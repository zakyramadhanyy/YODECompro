// Generator situs statis PT YODE. Tanpa dependensi: jalankan `node src/build.mjs` dari folder proyek.
// Konten berasal dari content/*.json (dikelola lewat CMS: `node cms/server.mjs`).
// Menulis setiap halaman sebagai <rute>/index.html, sehingga URL bersih (/about-us/, /layanan/<slug>/) bekerja
// di Live Server, Vercel, Netlify, atau hosting statis lain.
//
// Variabel lingkungan (dipakai CMS untuk preview):
//   CONTENT_DIR  folder konten (bawaan: content/)
//   OUT_DIR      folder hasil (bawaan: folder proyek)
import { writeFileSync, mkdirSync, readdirSync, existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page } from './layout.mjs';
import { products } from './data/products.mjs';
import { articles } from './data/articles.mjs';
import { homePage } from './pages/home.mjs';
import { about } from './pages/about.mjs';
import { productsPage } from './pages/products.mjs';
import { productDetail } from './pages/product-detail.mjs';
import { articlesPage, articleDetail } from './pages/articles.mjs';
import { faqPage } from './pages/faq.mjs';
import { contactPage } from './pages/contact.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = process.env.OUT_DIR || join(here, '..');

const pages = [
  homePage,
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
  if (/—/.test(html)) console.warn(`Peringatan: ada tanda pisah panjang (—) di /${pg.path}`);
  const out = join(root, pg.path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  if (!process.env.QUIET) console.log('ditulis', '/' + pg.path);
}

// Hapus halaman layanan dan artikel lama yang sudah dihapus atau dijadikan draf lewat CMS.
// Hanya folder berisi index.html di dalam layanan/ dan artikel/ yang disentuh.
for (const [folder, live] of [['layanan', products.map((p) => p.slug)], ['artikel', articles.map((a) => a.slug)]]) {
  const dir = join(root, folder);
  if (!existsSync(dir)) continue;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || live.includes(entry.name)) continue;
    const sub = join(dir, entry.name);
    const files = readdirSync(sub);
    if (files.length === 1 && files[0] === 'index.html') {
      rmSync(sub, { recursive: true });
      console.log('dihapus', `/${folder}/${entry.name}/`);
    }
  }
}

console.log(`${pages.length} halaman selesai.`);
