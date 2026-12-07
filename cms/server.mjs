// CMS PT YODE: server lokal tanpa dependensi.
// Jalankan dari folder proyek:  node cms/server.mjs   lalu buka http://localhost:4321
//
// Alur kerja:
//   1. Admin mengubah konten di CMS. Perubahan disimpan sebagai DRAF (cms/.draft/) dan langsung dibuatkan
//      PREVIEW (cms/.preview/), tanpa mengubah website.
//   2. "Publikasikan" menyalin draf ke content/ lalu membangun ulang website (index.html di folder proyek).
//   3. Commit & push ke GitHub agar Vercel menayangkan versi terbaru.
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync, cpSync, rmSync, createReadStream } from 'node:fs';
import { join, dirname, extname, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { DOCS, MIME, IMAGE_EXT, serialize, uploadName, validate } from './lib/shared.mjs';

const CMS = dirname(fileURLToPath(import.meta.url));
const ROOT = join(CMS, '..');
const CONTENT = join(ROOT, 'content');
const DRAFT = join(CMS, '.draft');
const PREVIEW = join(CMS, '.preview');
const ADMIN = join(CMS, 'admin');
const UPLOADS = join(ROOT, 'assets', 'uploads');
const PORT = Number(process.env.PORT) || 4321;

/* ---------- Draf ---------- */
const read = (dir, name) => JSON.parse(readFileSync(join(dir, `${name}.json`), 'utf8'));
const write = (dir, name, data) => writeFileSync(join(dir, `${name}.json`), serialize(data));
function ensureDraft() {
  mkdirSync(DRAFT, { recursive: true });
  for (const d of DOCS) if (!existsSync(join(DRAFT, `${d}.json`))) cpSync(join(CONTENT, `${d}.json`), join(DRAFT, `${d}.json`));
}
const changedDocs = () => DOCS.filter((d) => readFileSync(join(DRAFT, `${d}.json`), 'utf8') !== readFileSync(join(CONTENT, `${d}.json`), 'utf8'));

/* ---------- Build (berurutan, satu per satu) ---------- */
let queue = Promise.resolve();
function build(contentDir, outDir, { drafts = false } = {}) {
  const run = () => new Promise((resolve) => {
    const child = spawn(process.execPath, [join(ROOT, 'src', 'build.mjs')], {
      cwd: ROOT, env: { ...process.env, CONTENT_DIR: contentDir, OUT_DIR: outDir, QUIET: '1', INCLUDE_DRAFTS: drafts ? '1' : '' },
    });
    let log = '';
    child.stdout.on('data', (b) => { log += b; });
    child.stderr.on('data', (b) => { log += b; });
    child.on('close', (code) => resolve({ ok: code === 0, log: log.trim() }));
  });
  queue = queue.then(run, run);
  return queue;
}
const buildPreview = () => build(DRAFT, PREVIEW, { drafts: true });

/* ---------- HTTP ---------- */
const json = (res, code, body) => { res.writeHead(code, { 'Content-Type': MIME['.json'], 'Cache-Control': 'no-store' }); res.end(JSON.stringify(body)); };
function body(req, limit = 12 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on('data', (c) => { size += c.length; if (size > limit) { reject(new Error('Ukuran file terlalu besar (maks. 12 MB).')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
function serveFile(res, base, rel) {
  let file = normalize(join(base, decodeURIComponent(rel)));
  if (!file.startsWith(base + sep) && file !== base) { res.writeHead(403); return res.end(); }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Tidak ditemukan'); }
  res.writeHead(200, { 'Content-Type': MIME[extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  createReadStream(file).pipe(res);
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;
  try {
    if (path === '/') { res.writeHead(302, { Location: '/admin/' }); return res.end(); }

    // Semua konten (draf) + daftar dokumen yang berbeda dari versi tayang
    if (path === '/api/config' && req.method === 'GET') {
      return json(res, 200, { mode: 'local', siteUrl: '/site/', loggedIn: true });
    }
    if (path === '/api/content' && req.method === 'GET') {
      const docs = Object.fromEntries(DOCS.map((d) => [d, read(DRAFT, d)]));
      return json(res, 200, { docs, changed: changedDocs() });
    }
    // Simpan satu dokumen sebagai draf, lalu perbarui preview
    const m = path.match(/^\/api\/content\/([a-z-]+)$/);
    if (m && req.method === 'PUT') {
      const name = m[1];
      let data;
      try { data = JSON.parse((await body(req)).toString('utf8')); } catch { return json(res, 400, { error: 'Data tidak bisa dibaca.' }); }
      const err = validate(name, data);
      if (err) return json(res, 422, { error: err });
      const previous = readFileSync(join(DRAFT, `${name}.json`), 'utf8');
      write(DRAFT, name, data);
      const result = await buildPreview();
      if (!result.ok) {
        writeFileSync(join(DRAFT, `${name}.json`), previous); // kembalikan draf bila preview gagal dibuat
        await buildPreview();
        return json(res, 500, { error: 'Preview gagal dibuat. Perubahan dibatalkan.', log: result.log });
      }
      return json(res, 200, { ok: true, changed: changedDocs() });
    }
    // Publikasikan semua draf ke website
    if (path === '/api/publish' && req.method === 'POST') {
      const changed = changedDocs();
      const backup = Object.fromEntries(DOCS.map((d) => [d, readFileSync(join(CONTENT, `${d}.json`), 'utf8')]));
      for (const d of DOCS) cpSync(join(DRAFT, `${d}.json`), join(CONTENT, `${d}.json`));
      const result = await build(CONTENT, ROOT);
      if (!result.ok) {
        for (const d of DOCS) writeFileSync(join(CONTENT, `${d}.json`), backup[d]);
        await build(CONTENT, ROOT);
        return json(res, 500, { error: 'Website gagal dibangun. Tidak ada yang dipublikasikan.', log: result.log });
      }
      return json(res, 200, { ok: true, published: changed, changed: changedDocs() });
    }
    // Buang semua draf (kembali ke versi tayang)
    if (path === '/api/discard' && req.method === 'POST') {
      for (const d of DOCS) cpSync(join(CONTENT, `${d}.json`), join(DRAFT, `${d}.json`));
      await buildPreview();
      return json(res, 200, { ok: true, changed: changedDocs() });
    }
    // Unggah gambar ke assets/uploads/
    if (path === '/api/upload' && req.method === 'POST') {
      const type = String(req.headers['content-type'] || '').split(';')[0];
      if (!IMAGE_EXT[type]) return json(res, 415, { error: 'Format gambar harus JPG, PNG, atau WebP.' });
      const buf = await body(req);
      mkdirSync(UPLOADS, { recursive: true });
      const file = uploadName(url.searchParams.get('name'), type);
      writeFileSync(join(UPLOADS, file), buf);
      return json(res, 200, { src: `/assets/uploads/${file}` });
    }
    // Daftar gambar yang sudah diunggah
    if (path === '/api/uploads' && req.method === 'GET') {
      const files = existsSync(UPLOADS) ? readdirSync(UPLOADS).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)) : [];
      return json(res, 200, { files: files.map((f) => `/assets/uploads/${f}`).reverse() });
    }

    // File statis
    if (path.startsWith('/admin/')) return serveFile(res, ADMIN, path.slice('/admin/'.length) || 'index.html');
    if (path.startsWith('/preview/assets/')) return serveFile(res, join(ROOT, 'assets'), path.slice('/preview/assets/'.length));
    if (path.startsWith('/preview/')) return serveFile(res, PREVIEW, path.slice('/preview/'.length));
    if (path.startsWith('/assets/')) return serveFile(res, join(ROOT, 'assets'), path.slice('/assets/'.length));
    if (path.startsWith('/site/')) return serveFile(res, ROOT, path.slice('/site/'.length)); // versi tayang (lokal)
    res.writeHead(404); res.end();
  } catch (e) {
    json(res, 500, { error: e.message || 'Terjadi kesalahan.' });
  }
});

ensureDraft();
buildPreview().then((r) => {
  if (!r.ok) console.error('Preview gagal dibuat:\n' + r.log);
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`\n  CMS PT YODE berjalan di  http://localhost:${PORT}\n  Tekan Ctrl+C untuk berhenti.\n`);
  });
});
