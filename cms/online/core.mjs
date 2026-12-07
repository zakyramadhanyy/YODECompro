// CMS online (Vercel): API, preview, dan proksi foto unggahan. Semua data disimpan di repo GitHub.
//
//   Cabang cms-draft  draf konten (content/*.json) dan foto unggahan (assets/uploads/) yang belum tayang.
//   Cabang main       website yang tayang. "Publikasikan" membangun ulang HTML dari draf lalu membuat satu commit
//                     di main; Vercel kemudian menayangkan website baru (sekitar 1 menit).
//
// Variabel lingkungan wajib: ADMIN_PASSWORD, GITHUB_TOKEN, GITHUB_REPO. Opsional: SITE_URL, SESSION_SECRET,
// GITHUB_BRANCH, DRAFT_BRANCH. Lihat cms/ONLINE.md.
import { spawn } from 'node:child_process';
import { createHash, createHmac, timingSafeEqual, randomBytes } from 'node:crypto';
import { mkdirSync, writeFileSync, readFileSync, existsSync, statSync, readdirSync, rmSync, renameSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, extname, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOCS, MIME, IMAGE_EXT, serialize, uploadName, validate } from '../lib/shared.mjs';
import * as git from './github.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
// Salinan src/ dan assets/ yang dibundel bersama fungsi (dibuat oleh cms/vercel-prepare.mjs).
const SITE = process.env.CMS_SITE_DIR || join(HERE, '..', '_site');
const TMP = join(tmpdir(), 'yode-cms');
const BASE_FILE = 'cms/.draft-base'; // di cabang draf: commit main yang menjadi dasar draf
const UPLOAD_LIMIT = 4.4 * 1024 * 1024; // batas body Vercel 4,5 MB
const COOKIE = 'yode_cms';
const SESSION_DAYS = 7;

/* ======================= Utilitas HTTP ======================= */
const send = (res, code, body, headers = {}) => {
  res.writeHead(code, { 'Cache-Control': 'no-store', ...headers });
  res.end(body);
};
const json = (res, code, data, headers = {}) => send(res, code, JSON.stringify(data), { 'Content-Type': MIME['.json'], ...headers });
function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) { reject(Object.assign(new Error('Ukuran file terlalu besar (maks. 4 MB).'), { status: 413 })); req.destroy(); }
      else chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

/* ======================= Login ======================= */
const secret = () => createHash('sha256').update(`yode-cms|${process.env.SESSION_SECRET || `${process.env.ADMIN_PASSWORD}|${process.env.GITHUB_TOKEN}`}`).digest();
const sign = (v) => createHmac('sha256', secret()).update(v).digest('base64url');
function sessionOk(req) {
  const m = String(req.headers.cookie || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  if (!m) return false;
  const [exp, sig] = m[1].split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sig); const b = Buffer.from(sign(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}
function sessionCookie(req, value, maxAge) {
  const secure = req.headers['x-forwarded-proto'] === 'https' || process.env.VERCEL ? '; Secure' : '';
  return `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}
function passwordOk(input) {
  const a = createHash('sha256').update(String(input || '')).digest();
  const b = createHash('sha256').update(String(process.env.ADMIN_PASSWORD)).digest();
  return timingSafeEqual(a, b);
}

/* ======================= Status draf ======================= */
const contentPath = (d) => `content/${d}.json`;
const changedDocs = (draft, live) => DOCS.filter((d) => draft.files.get(contentPath(d)) !== live.files.get(contentPath(d)));

// Membaca cabang draf dan main. Bila main berubah di luar CMS (misalnya developer push), dokumen yang
// tidak diubah di CMS ikut diperbarui ke versi main; dokumen yang sedang diubah di CMS tetap memakai draf.
async function state() {
  const liveSha = await git.headSha(git.LIVE());
  if (!liveSha) throw Object.assign(new Error(`Cabang ${git.LIVE()} tidak ditemukan di repo.`), { status: 500 });
  let draftSha = await git.headSha(git.DRAFT());
  if (!draftSha) {
    await git.createBranch(git.DRAFT(), liveSha);
    draftSha = liveSha;
  }
  let [draft, live] = await Promise.all([git.tree(draftSha), git.tree(liveSha)]);
  const baseSha = draft.files.has(BASE_FILE) ? (await git.blob(draft.files.get(BASE_FILE))).toString('utf8').trim() : null;
  if (baseSha !== liveSha) {
    const base = baseSha ? await git.tree(baseSha).catch(() => null) : null;
    const changes = [];
    for (const d of DOCS) {
      const p = contentPath(d);
      const dv = draft.files.get(p); const lv = live.files.get(p);
      const untouched = base ? dv === base.files.get(p) : true; // tanpa dasar (draf baru dibuat): ikuti main
      if (untouched && dv !== lv && lv) changes.push({ path: p, sha: lv });
    }
    changes.push({ path: BASE_FILE, sha: await git.createBlob(Buffer.from(liveSha + '\n')) });
    try {
      draftSha = await git.commit(git.DRAFT(), draftSha, draft.treeSha, changes, 'CMS: sinkronkan draf dengan website tayang');
      draft = await git.tree(draftSha);
    } catch (e) {
      if (e.status !== 422) throw e; // simpanan lain berjalan bersamaan: pakai keadaan terbaru
      draftSha = await git.headSha(git.DRAFT());
      draft = await git.tree(draftSha);
    }
  }
  return { liveSha, draftSha, live, draft };
}

async function loadDocs(tree) {
  const entries = await Promise.all(DOCS.map(async (d) => {
    const sha = tree.files.get(contentPath(d));
    if (!sha) throw Object.assign(new Error(`File ${contentPath(d)} tidak ada di repo.`), { status: 500 });
    return [d, JSON.parse((await git.blob(sha)).toString('utf8'))];
  }));
  return Object.fromEntries(entries);
}

/* ======================= Build ======================= */
function runBuild(docs, outDir, { drafts }) {
  const contentDir = join(TMP, `content-${randomBytes(6).toString('hex')}`);
  mkdirSync(contentDir, { recursive: true });
  for (const d of DOCS) writeFileSync(join(contentDir, `${d}.json`), serialize(docs[d]));
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [join(SITE, 'src', 'build.mjs')], {
      cwd: SITE, env: { ...process.env, CONTENT_DIR: contentDir, OUT_DIR: outDir, QUIET: '1', INCLUDE_DRAFTS: drafts ? '1' : '' },
    });
    let log = '';
    child.stdout.on('data', (b) => { log += b; });
    child.stderr.on('data', (b) => { log += b; });
    child.on('error', (e) => { log += e.message; });
    child.on('close', (code) => { rmSync(contentDir, { recursive: true, force: true }); resolve({ ok: code === 0, log: log.trim() }); });
  });
}
function walk(dir, base = '') {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${e.name}` : e.name;
    if (e.isDirectory()) out.push(...walk(join(dir, e.name), rel));
    else out.push(rel);
  }
  return out;
}

// Preview dibuat per commit draf dan disimpan sementara di /tmp instance fungsi.
const previewDir = (sha) => join(TMP, 'preview', sha);
const building = new Map();
function ensurePreview(sha, tree) {
  if (existsSync(join(previewDir(sha), 'index.html'))) return Promise.resolve(previewDir(sha));
  if (building.has(sha)) return building.get(sha);
  const job = (async () => {
    const docs = await loadDocs(tree);
    const tmp = join(TMP, `build-${randomBytes(6).toString('hex')}`);
    const r = await runBuild(docs, tmp, { drafts: true });
    if (!r.ok) throw Object.assign(new Error('Preview gagal dibuat.'), { status: 500, log: r.log });
    keepPreview(tmp, sha);
    return previewDir(sha);
  })().finally(() => building.delete(sha));
  building.set(sha, job);
  return job;
}
function keepPreview(tmp, sha) {
  const root = join(TMP, 'preview');
  mkdirSync(root, { recursive: true });
  const dest = previewDir(sha);
  if (existsSync(dest)) rmSync(tmp, { recursive: true, force: true });
  else renameSync(tmp, dest);
  const all = readdirSync(root).map((n) => ({ n, t: statSync(join(root, n)).mtimeMs })).sort((a, b) => b.t - a.t);
  for (const old of all.slice(4)) rmSync(join(root, old.n), { recursive: true, force: true });
}

/* ======================= File statis ======================= */
function serveFrom(res, base, rel, cache = 'no-store') {
  let file = normalize(join(base, decodeURIComponent(rel)));
  if (!file.startsWith(base + sep) && file !== base) return send(res, 403, '');
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!extname(file)) file = join(file, 'index.html');
  if (!existsSync(file)) return send(res, 404, 'Tidak ditemukan', { 'Content-Type': MIME['.txt'] });
  send(res, 200, readFileSync(file), { 'Content-Type': MIME[extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': cache });
}
async function serveUpload(res, rel) {
  const name = decodeURIComponent(rel);
  if (!/^[a-z0-9-]+\.(jpg|png|webp)$/.test(name)) return send(res, 404, '');
  const draftSha = await git.headSha(git.DRAFT());
  const liveSha = await git.headSha(git.LIVE());
  let sha = draftSha ? (await git.tree(draftSha)).files.get(`assets/uploads/${name}`) : null;
  if (!sha && liveSha) sha = (await git.tree(liveSha)).files.get(`assets/uploads/${name}`);
  if (!sha) return send(res, 404, '');
  send(res, 200, await git.blob(sha), { 'Content-Type': MIME[extname(name)], 'Cache-Control': 'private, max-age=31536000, immutable' });
}

/* ======================= Mode demo ======================= */
// Tanpa ADMIN_PASSWORD, GITHUB_TOKEN, dan GITHUB_REPO (atau dengan CMS_DEMO=1) admin berjalan sebagai demo:
// terbuka tanpa password, konten dibaca dari salinan yang dibundel, "Simpan" hanya memperbarui preview,
// dan tidak ada yang ditulis ke GitHub. Publikasi dan unggah foto dimatikan.
const REQUIRED = ['ADMIN_PASSWORD', 'GITHUB_TOKEN', 'GITHUB_REPO'];
const isDemo = () => process.env.CMS_DEMO === '1' || REQUIRED.every((k) => !process.env[k]?.trim());
const DEMO_BASE = 'demo-base';
const demoDocs = () => Object.fromEntries(DOCS.map((d) => [d, JSON.parse(readFileSync(join(SITE, 'content', `${d}.json`), 'utf8'))]));
const demoRev = (docs) => createHash('sha1').update(DOCS.map((d) => serialize(docs[d])).join('\0')).digest('hex');
function demoPreview(rev, docs) {
  if (existsSync(join(previewDir(rev), 'index.html'))) return Promise.resolve(previewDir(rev));
  if (building.has(rev)) return building.get(rev);
  const job = (async () => {
    const tmp = join(TMP, `build-${randomBytes(6).toString('hex')}`);
    const r = await runBuild(docs, tmp, { drafts: true });
    if (!r.ok) { rmSync(tmp, { recursive: true, force: true }); throw Object.assign(new Error('Preview gagal dibuat.'), { status: 500, log: r.log }); }
    keepPreview(tmp, rev);
    return previewDir(rev);
  })().finally(() => building.delete(rev));
  building.set(rev, job);
  return job;
}
const DEMO_OFF = 'Mode demo: perubahan tidak disimpan dan tidak bisa dipublikasikan.';

async function demoRoute(req, res, url, path, method) {
  if (path === '/api/config' && method === 'GET') {
    return json(res, 200, { mode: 'demo', siteUrl: process.env.SITE_URL || '', ready: true, loggedIn: true });
  }
  if (method !== 'GET' && req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) {
    return json(res, 403, { error: 'Permintaan ditolak.' });
  }
  if (path === '/api/content' && method === 'GET') return json(res, 200, { docs: demoDocs(), changed: [], rev: DEMO_BASE });
  // Simpan (demo): admin mengirim semua dokumen; hanya preview yang dibangun ulang.
  if (path === '/api/demo/save' && method === 'POST') {
    let body;
    try { body = JSON.parse((await readBody(req, UPLOAD_LIMIT)).toString('utf8')); } catch (e) { return json(res, e.status || 400, { error: e.status ? e.message : 'Data tidak bisa dibaca.' }); }
    const base = demoDocs();
    const docs = Object.fromEntries(DOCS.map((d) => [d, body?.docs?.[d] ?? base[d]]));
    const err = validate(body?.name, docs[body?.name]);
    if (err) return json(res, 422, { error: err });
    const rev = demoRev(docs);
    await demoPreview(rev, docs);
    const changed = DOCS.filter((d) => serialize(docs[d]) !== serialize(base[d]));
    return json(res, 200, { ok: true, changed, rev });
  }
  if (path === '/api/discard' && method === 'POST') return json(res, 200, { ok: true, changed: [], rev: DEMO_BASE });
  if (path === '/api/uploads' && method === 'GET') {
    const dir = join(SITE, 'assets', 'uploads');
    const files = existsSync(dir) ? readdirSync(dir).filter((n) => /\.(jpe?g|png|webp)$/i.test(n)).map((n) => `/assets/uploads/${n}`) : [];
    return json(res, 200, { files: files.reverse() });
  }
  if (path.startsWith('/api/')) return json(res, 403, { error: DEMO_OFF });
  for (const prefix of ['/assets/uploads/', '/preview/assets/uploads/']) {
    if (path.startsWith(prefix) && method === 'GET') return serveFrom(res, join(SITE, 'assets', 'uploads'), path.slice(prefix.length), 'public, max-age=300');
  }
  if (path.startsWith('/preview/assets/') && method === 'GET') return serveFrom(res, join(SITE, 'assets'), path.slice('/preview/assets/'.length), 'public, max-age=300');
  if ((path === '/preview' || path.startsWith('/preview/')) && method === 'GET') {
    // Preview simpanan demo ada di /tmp instance yang membuatnya; bila tidak ada, tampilkan konten asli.
    const rev = url.searchParams.get('rev');
    const dir = rev && /^[0-9a-f]{40}$/.test(rev) && existsSync(join(previewDir(rev), 'index.html'))
      ? previewDir(rev) : await demoPreview(DEMO_BASE, demoDocs());
    return serveFrom(res, dir, path.slice('/preview'.length).replace(/^\//, ''));
  }
  return json(res, 404, { error: 'Tidak ditemukan.' });
}

/* ======================= Router ======================= */
async function retryOnConflict(fn) {
  try { return await fn(); } catch (e) {
    if (e.status !== 422) throw e;
    return fn(); // cabang bergeser karena simpanan lain: baca ulang lalu coba sekali lagi
  }
}

async function route(req, res) {
  const url = new URL(req.url, 'http://cms.local');
  const path = url.searchParams.get('__p') || url.pathname;
  const method = req.method;

  if (isDemo()) return demoRoute(req, res, url, path, method);
  if (path === '/api/config' && method === 'GET') {
    const missing = REQUIRED.filter((k) => !process.env[k]?.trim());
    const ready = missing.length === 0;
    return json(res, 200, { mode: 'online', siteUrl: process.env.SITE_URL || '', ready, missing, loggedIn: ready && sessionOk(req) });
  }
  if (!process.env.ADMIN_PASSWORD) return json(res, 503, { error: 'Password admin belum diatur. Isi ADMIN_PASSWORD di pengaturan Vercel.' });

  // Tolak permintaan pengubah data dari situs lain.
  if (method !== 'GET' && req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) {
    return json(res, 403, { error: 'Permintaan ditolak.' });
  }
  if (path === '/api/login' && method === 'POST') {
    let body = {};
    try { body = JSON.parse((await readBody(req, 4096)).toString('utf8') || '{}'); } catch { /* kosong */ }
    if (!passwordOk(body.password)) {
      await new Promise((r) => setTimeout(r, 600));
      return json(res, 401, { error: 'Password salah.' });
    }
    const exp = String(Date.now() + SESSION_DAYS * 864e5);
    return json(res, 200, { ok: true }, { 'Set-Cookie': sessionCookie(req, `${exp}.${sign(exp)}`, SESSION_DAYS * 86400) });
  }
  if (path === '/api/logout' && method === 'POST') {
    return json(res, 200, { ok: true }, { 'Set-Cookie': sessionCookie(req, '', 0) });
  }

  if (!sessionOk(req)) {
    if (path.startsWith('/api/')) return json(res, 401, { error: 'Sesi berakhir. Silakan masuk lagi.', login: true });
    return send(res, 401, 'Silakan masuk ke CMS terlebih dahulu.', { 'Content-Type': MIME['.txt'] });
  }

  // Semua konten (draf) + daftar dokumen yang berbeda dari versi tayang
  if (path === '/api/content' && method === 'GET') {
    const st = await state();
    return json(res, 200, { docs: await loadDocs(st.draft), changed: changedDocs(st.draft, st.live), rev: st.draftSha });
  }

  // Simpan satu dokumen sebagai draf (commit di cabang draf), setelah dipastikan website tetap bisa dibangun
  const m = path.match(/^\/api\/content\/([a-z-]+)$/);
  if (m && method === 'PUT') {
    const name = m[1];
    let data;
    try { data = JSON.parse((await readBody(req, UPLOAD_LIMIT)).toString('utf8')); } catch (e) { return json(res, e.status || 400, { error: e.status ? e.message : 'Data tidak bisa dibaca.' }); }
    const err = validate(name, data);
    if (err) return json(res, 422, { error: err });
    const result = await retryOnConflict(async () => {
      const st = await state();
      const docs = { ...(await loadDocs(st.draft)), [name]: data };
      const tmp = join(TMP, `build-${randomBytes(6).toString('hex')}`);
      const b = await runBuild(docs, tmp, { drafts: true });
      if (!b.ok) { rmSync(tmp, { recursive: true, force: true }); return { fail: b.log }; }
      const sha = await git.createBlob(Buffer.from(serialize(data)));
      const p = contentPath(name);
      let newSha = st.draftSha;
      if (st.draft.files.get(p) !== sha) newSha = await git.commit(git.DRAFT(), st.draftSha, st.draft.treeSha, [{ path: p, sha }], `CMS: simpan draf ${name}`);
      keepPreview(tmp, newSha);
      const draft = await git.tree(newSha);
      return { changed: changedDocs(draft, st.live), rev: newSha };
    });
    if (result.fail) return json(res, 500, { error: 'Preview gagal dibuat. Perubahan tidak disimpan.', log: result.fail });
    return json(res, 200, { ok: true, changed: result.changed, rev: result.rev });
  }

  // Publikasikan: bangun ulang website dari draf lalu commit ke cabang website
  if (path === '/api/publish' && method === 'POST') {
    const st = await state();
    const changed = changedDocs(st.draft, st.live);
    const docs = await loadDocs(st.draft);
    for (const d of DOCS) { const err = validate(d, docs[d]); if (err) return json(res, 422, { error: err }); }
    const out = join(TMP, `publish-${randomBytes(6).toString('hex')}`);
    try {
      const b = await runBuild(docs, out, { drafts: false });
      if (!b.ok) return json(res, 500, { error: 'Website gagal dibangun. Tidak ada yang dipublikasikan.', log: b.log });
      const changes = [];
      const built = walk(out);
      for (const rel of built) {
        const buf = readFileSync(join(out, rel));
        if (st.live.files.get(rel) !== git.blobSha(buf)) changes.push({ path: rel, sha: await git.createBlob(buf) });
      }
      // Halaman layanan dan artikel yang dihapus atau dijadikan draf
      const builtSet = new Set(built);
      for (const p of st.live.files.keys()) {
        if (/^(layanan|artikel)\/[^/]+\/index\.html$/.test(p) && !builtSet.has(p)) changes.push({ path: p, sha: null });
      }
      for (const d of DOCS) {
        const p = contentPath(d);
        if (st.draft.files.get(p) !== st.live.files.get(p)) changes.push({ path: p, sha: st.draft.files.get(p) });
      }
      for (const [p, sha] of st.draft.files) {
        if (p.startsWith('assets/uploads/') && st.live.files.get(p) !== sha) changes.push({ path: p, sha });
      }
      if (!changes.length) return json(res, 200, { ok: true, published: [], changed: [] });
      try {
        await git.commit(git.LIVE(), st.liveSha, st.live.treeSha, changes, `CMS: publikasikan ${changed.join(', ') || 'konten'}`);
      } catch (e) {
        if (e.status === 422) return json(res, 409, { error: 'Website baru saja diperbarui dari tempat lain. Muat ulang halaman lalu publikasikan lagi.' });
        throw e;
      }
      return json(res, 200, { ok: true, published: changed, changed: [] });
    } finally {
      rmSync(out, { recursive: true, force: true });
    }
  }

  // Buang semua draf: kembalikan content/*.json di cabang draf ke versi tayang
  if (path === '/api/discard' && method === 'POST') {
    const rev = await retryOnConflict(async () => {
      const st = await state();
      const changes = changedDocs(st.draft, st.live).map((d) => ({ path: contentPath(d), sha: st.live.files.get(contentPath(d)) }));
      return changes.length ? git.commit(git.DRAFT(), st.draftSha, st.draft.treeSha, changes, 'CMS: buang draf') : st.draftSha;
    });
    return json(res, 200, { ok: true, changed: [], rev });
  }

  // Unggah gambar: disimpan di cabang draf, ikut tayang saat dipublikasikan
  if (path === '/api/upload' && method === 'POST') {
    const type = String(req.headers['content-type'] || '').split(';')[0];
    if (!IMAGE_EXT[type]) return json(res, 415, { error: 'Format gambar harus JPG, PNG, atau WebP.' });
    let buf;
    try { buf = await readBody(req, UPLOAD_LIMIT); } catch (e) { return json(res, e.status || 400, { error: e.message }); }
    if (!buf.length) return json(res, 400, { error: 'File kosong.' });
    const file = uploadName(url.searchParams.get('name'), type);
    const sha = await git.createBlob(buf);
    await retryOnConflict(async () => {
      const st = await state();
      await git.commit(git.DRAFT(), st.draftSha, st.draft.treeSha, [{ path: `assets/uploads/${file}`, sha }], `CMS: unggah ${file}`);
    });
    return json(res, 200, { src: `/assets/uploads/${file}` });
  }
  if (path === '/api/uploads' && method === 'GET') {
    const st = await state();
    const files = [...st.draft.files.keys()].filter((p) => /^assets\/uploads\/[^/]+\.(jpe?g|png|webp)$/i.test(p)).map((p) => `/${p}`);
    return json(res, 200, { files: files.reverse() });
  }

  // Foto unggahan (dipakai di admin dan di preview)
  for (const prefix of ['/assets/uploads/', '/preview/assets/uploads/']) {
    if (path.startsWith(prefix) && method === 'GET') return serveUpload(res, path.slice(prefix.length));
  }
  // Aset website lain untuk preview (biasanya sudah dilayani langsung sebagai file statis)
  if (path.startsWith('/preview/assets/') && method === 'GET') return serveFrom(res, join(SITE, 'assets'), path.slice('/preview/assets/'.length), 'public, max-age=300');

  // Halaman preview dari draf terbaru
  if ((path === '/preview' || path.startsWith('/preview/')) && method === 'GET') {
    // ?rev= dari admin memastikan preview memakai simpanan terbaru walau GitHub belum selesai memperbarui cabang.
    const rev = url.searchParams.get('rev');
    const sha = (rev && /^[0-9a-f]{40}$/.test(rev) ? rev : null) || await git.headSha(git.DRAFT()) || await git.headSha(git.LIVE());
    const dir = await ensurePreview(sha, await git.tree(sha));
    return serveFrom(res, dir, path.slice('/preview'.length).replace(/^\//, ''));
  }

  return json(res, 404, { error: 'Tidak ditemukan.' });
}

export default async function handler(req, res) {
  try {
    await route(req, res);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) json(res, e.status && e.status < 600 ? e.status : 500, { error: e.message || 'Terjadi kesalahan.', log: e.log });
  }
}
