// Artikel dari content/articles.json (dikelola lewat CMS). Urutan tampil: tanggal terbaru di atas.
// Artikel berstatus draft tidak tampil di website.
import { articlesDoc, published } from '../content.mjs';

export const articles = published(articlesDoc.items)
  .slice()
  .sort((a, b) => String(b.date).localeCompare(String(a.date)));

const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export function formatDate(iso) {
  const [y, m, d] = String(iso).split('-').map(Number);
  return y && m && d ? `${d} ${BULAN[m - 1]} ${y}` : '';
}
export const dateTag = (a) => `<time datetime="${a.date}">${formatDate(a.date)}</time>`;

export const categories = [...new Set(articles.map((a) => a.category))];
