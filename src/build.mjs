// Generator situs statis PT YODE. Tanpa dependensi: jalankan `node src/build.mjs` dari folder proyek.
// Menulis setiap halaman sebagai <rute>/index.html, sehingga URL bersih (/about-us/, /layanan/<slug>/) bekerja
// di Live Server, Vercel, Netlify, atau hosting statis lain.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page } from './layout.mjs';
import { products } from './data/products.mjs';
import { articles } from './data/articles.mjs';
import { about } from './pages/about.mjs';
import { productsPage } from './pages/products.mjs';
import { productDetail } from './pages/product-detail.mjs';
import { articlesPage, articleDetail, articleCard } from './pages/articles.mjs';
import { faqPage } from './pages/faq.mjs';
import { contactPage } from './pages/contact.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

// Beranda: konten <main> yang sudah disetujui disimpan apa adanya di src/pages/home.html
const homeMain = readFileSync(join(here, 'pages/home.html'), 'utf8');
const home = {
  path: '',
  depth: 0,
  active: 'home',
  title: 'PT Yasa Optima Daya Ecoclean (YODE) | Jasa Kebersihan Profesional untuk Bisnis',
  description: 'PT Yasa Optima Daya Ecoclean (YODE) menyediakan tenaga kebersihan harian dan deep cleaning untuk fasilitas kesehatan, ruang kerja, ruang produksi makanan dan minuman, serta fasilitas umum.',
  body: () => homeMain.replace(/\s+$/, '').replace('<!--ARTIKEL-TERBARU-->', articles.slice(0, 3).map((a) => articleCard('', a)).join('\n        ')),
};

const pages = [
  home,
  about,
  productsPage,
  ...products.map(productDetail),
  articlesPage,
  ...articles.map(articleDetail),
  faqPage,
  contactPage,
];

for (const pg of pages) {
  const html = page(pg);
  if (/—/.test(html)) throw new Error(`Em dash ditemukan di ${pg.path || 'index'}`);
  const out = join(root, pg.path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log('ditulis', '/' + pg.path);
}
console.log(`${pages.length} halaman selesai.`);
