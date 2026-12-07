// Klien GitHub minimal (Git Data API) untuk CMS online. Tanpa dependensi.
//
// Variabel lingkungan:
//   GITHUB_TOKEN    token fine-grained dengan izin "Contents: Read and write" hanya untuk repo website
//   GITHUB_REPO     pemilik/nama repo, misalnya zakyramadhanyy/YODECompro
//   GITHUB_BRANCH   cabang website yang tayang (bawaan: main)
//   DRAFT_BRANCH    cabang penyimpanan draf CMS (bawaan: cms-draft)
//   GITHUB_API_URL  hanya untuk pengujian (bawaan: https://api.github.com)
import { createHash } from 'node:crypto';

const env = (k, d) => process.env[k] || d;
export const LIVE = () => env('GITHUB_BRANCH', 'main');
export const DRAFT = () => env('DRAFT_BRANCH', 'cms-draft');

export class GitHubError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

async function gh(method, path, body) {
  const token = env('GITHUB_TOKEN');
  const repo = env('GITHUB_REPO');
  if (!token || !repo) throw new GitHubError(500, 'CMS belum terhubung ke GitHub. Isi GITHUB_TOKEN dan GITHUB_REPO di pengaturan Vercel.');
  const res = await fetch(`${env('GITHUB_API_URL', 'https://api.github.com')}/repos/${repo}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'yode-cms',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = { message: text }; }
  if (!res.ok) {
    let msg = (data && data.message) || `GitHub menolak permintaan (${res.status}).`;
    if (res.status === 401) msg = 'Token GitHub tidak valid atau sudah kedaluwarsa. Perbarui GITHUB_TOKEN di pengaturan Vercel.';
    if (res.status === 403 && /rate limit/i.test(msg)) msg = 'Batas permintaan GitHub tercapai. Coba lagi beberapa menit lagi.';
    throw new GitHubError(res.status, msg);
  }
  return data;
}

// SHA blob versi git untuk sebuah isi file: dipakai untuk mengetahui file mana yang berubah tanpa mengunduhnya.
export const blobSha = (buf) => createHash('sha1').update(`blob ${buf.length}\0`).update(buf).digest('hex');

/* ---------- Cabang dan pohon file ---------- */
export async function headSha(branch) {
  try {
    return (await gh('GET', `/git/ref/heads/${encodeURIComponent(branch)}`)).object.sha;
  } catch (e) {
    if (e.status === 404) return null;
    throw e;
  }
}
export async function createBranch(branch, sha) {
  await gh('POST', '/git/refs', { ref: `refs/heads/${branch}`, sha });
}

const treeCache = new Map(); // commit sha -> { treeSha, files: Map(path -> blob sha) }
export async function tree(commitSha) {
  if (treeCache.has(commitSha)) return treeCache.get(commitSha);
  const commit = await gh('GET', `/git/commits/${commitSha}`);
  const t = await gh('GET', `/git/trees/${commit.tree.sha}?recursive=1`);
  if (t.truncated) throw new GitHubError(500, 'Repo terlalu besar untuk dibaca sekaligus.');
  const files = new Map(t.tree.filter((x) => x.type === 'blob').map((x) => [x.path, x.sha]));
  const out = { treeSha: commit.tree.sha, files };
  treeCache.set(commitSha, out);
  if (treeCache.size > 50) treeCache.delete(treeCache.keys().next().value);
  return out;
}

const blobCache = new Map(); // blob sha -> Buffer (isi blob tidak pernah berubah)
let blobBytes = 0;
export async function blob(sha) {
  if (blobCache.has(sha)) return blobCache.get(sha);
  const b = await gh('GET', `/git/blobs/${sha}`);
  const buf = Buffer.from(b.content, b.encoding === 'base64' ? 'base64' : 'utf8');
  blobCache.set(sha, buf);
  blobBytes += buf.length;
  while (blobBytes > 60 * 1024 * 1024 && blobCache.size) {
    const [k, v] = blobCache.entries().next().value;
    blobCache.delete(k); blobBytes -= v.length;
  }
  return buf;
}
export async function createBlob(buf) {
  const sha = blobSha(buf);
  if (!blobCache.has(sha)) {
    await gh('POST', '/git/blobs', { content: buf.toString('base64'), encoding: 'base64' });
    blobCache.set(sha, buf); blobBytes += buf.length;
  }
  return sha;
}

// Membuat satu commit di atas cabang. changes: [{ path, sha }] (sha null = hapus file).
// Gagal bila cabang sudah bergeser (ada simpanan lain di saat yang sama); pemanggil boleh mencoba ulang.
export async function commit(branch, parentSha, baseTreeSha, changes, message) {
  const t = await gh('POST', '/git/trees', {
    base_tree: baseTreeSha,
    tree: changes.map((c) => ({ path: c.path, mode: '100644', type: 'blob', sha: c.sha })),
  });
  const c = await gh('POST', '/git/commits', { message, tree: t.sha, parents: [parentSha] });
  await gh('PATCH', `/git/refs/heads/${encodeURIComponent(branch)}`, { sha: c.sha, force: false });
  return c.sha;
}
