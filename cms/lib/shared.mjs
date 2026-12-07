// Aturan yang dipakai bersama oleh CMS lokal (cms/server.mjs) dan CMS online (cms/api/cms.mjs).

// Dokumen konten di folder content/. Urutan ini juga urutan tampil di daftar perubahan.
export const DOCS = ['site', 'sectors', 'home', 'about', 'services-page', 'services', 'articles', 'faq', 'contact'];

// Format file JSON yang ditulis CMS. Harus sama persis di semua tempat agar perbandingan draf dan versi tayang akurat.
export const serialize = (data) => JSON.stringify(data, null, 2) + '\n';

export const IMAGE_EXT = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };

// Nama file unggahan: nama asli yang dirapikan + penanda waktu agar tidak bertabrakan.
export function uploadName(original, type) {
  const base = String(original || 'gambar').toLowerCase().replace(/\.[a-z0-9]+$/, '').normalize('NFD')
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 40) || 'gambar';
  return `${base}-${Date.now().toString(36)}${IMAGE_EXT[type]}`;
}

// Validasi sederhana sebelum disimpan. Mengembalikan pesan galat atau null.
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export function validate(name, data) {
  if (!DOCS.includes(name)) return 'Dokumen tidak dikenal.';
  if (!data || typeof data !== 'object' || Array.isArray(data)) return 'Data tidak valid.';
  for (const coll of ['services', 'articles']) {
    if (name !== coll) continue;
    const seen = new Set();
    for (const it of data.items || []) {
      if (!it.title || !String(it.title).trim()) return 'Setiap item wajib punya judul.';
      if (!SLUG.test(it.slug || '')) return `Alamat halaman "${it.slug || ''}" tidak valid. Gunakan huruf kecil, angka, dan tanda hubung.`;
      if (seen.has(it.slug)) return `Alamat halaman "${it.slug}" dipakai lebih dari satu item.`;
      seen.add(it.slug);
      if (coll === 'articles' && !/^\d{4}-\d{2}-\d{2}$/.test(it.date || '')) return `Tanggal artikel "${it.title}" belum diisi.`;
    }
  }
  return null;
}

export const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
};
