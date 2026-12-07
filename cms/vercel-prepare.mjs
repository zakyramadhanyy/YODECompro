// Langkah build proyek Vercel "CMS" (Root Directory: cms). Dijalankan otomatis oleh Vercel.
//   dist/   file statis admin: /admin/, /assets/ (logo), /preview/assets/ (CSS, JS, gambar website untuk preview)
//   _site/  salinan src/ dan assets/ yang dibundel bersama fungsi api/cms.mjs untuk membangun preview dan website
import { cpSync, rmSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const CMS = dirname(fileURLToPath(import.meta.url));
const ROOT = join(CMS, '..');
const DIST = join(CMS, 'dist');
const SITE = join(CMS, '_site');

for (const need of ['src', 'assets', 'content']) {
  if (!existsSync(join(ROOT, need))) {
    console.error(`Folder ${need}/ tidak ditemukan. Aktifkan "Include files outside the Root Directory" di pengaturan proyek Vercel.`);
    process.exit(1);
  }
}
rmSync(DIST, { recursive: true, force: true });
rmSync(SITE, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

cpSync(join(CMS, 'admin'), join(DIST, 'admin'), { recursive: true });
cpSync(join(ROOT, 'assets'), join(DIST, 'assets'), { recursive: true });
cpSync(join(ROOT, 'assets'), join(DIST, 'preview', 'assets'), { recursive: true });
cpSync(join(ROOT, 'src'), join(SITE, 'src'), { recursive: true });
cpSync(join(ROOT, 'assets'), join(SITE, 'assets'), { recursive: true });
cpSync(join(ROOT, 'content'), join(SITE, 'content'), { recursive: true }); // konten awal untuk mode demo

console.log('CMS siap: dist/ (admin statis) dan _site/ (generator website untuk fungsi).');
