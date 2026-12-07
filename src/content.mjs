// Pemuat konten: semua teks, gambar, dan daftar di website berasal dari file JSON di folder content/.
// File JSON itu yang diubah oleh CMS (node cms/server.mjs). Template di src/ hanya mengatur tata letak.
// CONTENT_DIR bisa diarahkan ke folder lain (dipakai CMS untuk membuat preview dari draf).
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = process.env.CONTENT_DIR || join(root, 'content');
const load = (name) => JSON.parse(readFileSync(join(dir, `${name}.json`), 'utf8'));

export const site = load('site');
export const sectorsDoc = load('sectors');
export const home = load('home');
export const about = load('about');
export const servicesPage = load('services-page');
export const servicesDoc = load('services');
export const articlesDoc = load('articles');
export const faqDoc = load('faq');
export const contact = load('contact');

// Konten berstatus "draft" tidak ditampilkan di website.
// Khusus preview CMS (INCLUDE_DRAFTS=1), draf ikut ditampilkan agar bisa dicek sebelum ditayangkan.
const includeDrafts = process.env.INCLUDE_DRAFTS === '1';
export const published = (list) => (list || []).filter((x) => x && (includeDrafts || x.status !== 'draft'));
