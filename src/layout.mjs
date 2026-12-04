// Kerangka halaman bersama: <head>, header, breadcrumb, footer, dialog Quick Call, panel CTA.
import { company, nav } from './data/site.mjs';
import { products } from './data/products.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- Gambar (Unsplash, sementara: ganti dengan foto asli PT YODE) ---------- */
export const unsplash = (id, w, h, q = 70) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=${q}`;
// <img> responsif dengan rasio tetap. ratio = lebar/tinggi.
export function img({ id, alt, pos }, { w, ratio, sizes, eager = false, cls = '' }) {
  const h = Math.round(w / ratio);
  const widths = [Math.round(w * 0.5), w, Math.round(w * 1.5)];
  const srcset = widths.map((x) => `${unsplash(id, x, Math.round(x / ratio))} ${x}w`).join(', ');
  return `<img${cls ? ` class="${cls}"` : ''} src="${unsplash(id, w, h)}" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} alt="${esc(alt)}"${pos ? ` style="object-position: ${pos}"` : ''}>`;
}

/* ---------- Ikon (SVG kecil, warna mengikuti teks) ---------- */
export const icon = {
  check: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  arrow: '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h11M10 4.5L14.5 9 10 13.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  plus: '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1v12M1 7h12" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  search: '<svg class="icon" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="7.5" cy="7.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11.7 11.7L16 16" stroke="currentColor" stroke-width="2"/></svg>',
  close: '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" stroke-width="2"/></svg>',
  link: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6.5 9.5l3-3M7 4.5l1.2-1.2a2.8 2.8 0 014 4L11 8.5M9 11.5l-1.2 1.2a2.8 2.8 0 01-4-4L5 7.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
};
export const checks = (items) => `<ul class="checks">${items.map((i) => `<li>${icon.check}<span>${i}</span></li>`).join('')}</ul>`;

/* ---------- Accordion ---------- */
export const accordion = (items, idPrefix = '') => `<div class="acc">${items.map((f, i) => `
  <details${f.id ? ` id="${f.id}"` : idPrefix ? ` id="${idPrefix}-${i + 1}"` : ''}>
    <summary><span>${f.q}</span><span class="chev">${icon.plus}</span></summary>
    <div class="acc-body"><p>${f.a}</p></div>
  </details>`).join('')}
</div>`;

/* ---------- Breadcrumb ---------- */
export function crumbs(p, trail) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>
    <li><a href="${p || './'}">Beranda</a></li>
    ${trail.map((t, i) => i === trail.length - 1
      ? `<li><span aria-current="page">${t.label}</span></li>`
      : `<li><a href="${p}${t.href}">${t.label}</a></li>`).join('\n    ')}
  </ol></nav>`;
}

/* ---------- Panel CTA penutup halaman dalam ---------- */
export function ctaPanel(p, { title, text, afterDark = false, secondary }) {
  const sec = secondary || { href: `${p}contact/`, label: 'Minta penawaran tertulis' };
  return `<section class="cta-band${afterDark ? ' after-dark' : ''}" aria-labelledby="cta-title">
    <div class="container">
      <div class="cta-panel cut on-dark" data-reveal-group>
        <div>
          <h2 class="h-section" id="cta-title" data-reveal>${title}</h2>
          <p class="lead" data-reveal>${text}</p>
        </div>
        <div class="cta-actions" data-reveal>
          <button class="btn btn-accent" type="button" data-open-quick-call>Schedule Quick Call</button>
          <a class="text-link" href="${sec.href}">${sec.label}</a>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------- Header ---------- */
function header(p, active) {
  const home = p || './';
  return `<header class="site-header" id="top">
  <div class="container nav">
    <!-- Logo sekunder (horizontal) dari Brand & Logo Guidelines. Logomark dipotong dari file guideline;
         ganti assets/logo-yode-mark.png dengan file SVG/PNG resolusi tinggi saat tersedia. -->
    <a class="brand" href="${active === 'home' ? '#top' : home}" aria-label="PT Yasa Optima Daya Ecoclean, ${active === 'home' ? 'kembali ke atas' : 'ke Beranda'}">
      <img class="logo-color" src="${p}assets/logo-yode-mark.png" width="152" height="171" alt="">
      ${active === "home" ? `<img class="logo-white" src="${p}assets/logo-yode-mark-white.png" width="152" height="171" alt="">` : ""}
      <span class="brand-text" aria-hidden="true"><span class="b1 wordmark">PT YASA OPTIMA DAYA</span><span class="b2 wordmark">ECOCLEAN</span></span>
    </a>

    <nav aria-label="Navigasi utama">
      <ul class="nav-links" id="nav-links">
        ${nav.map((n) => {
          const cur = active === n.key ? ' aria-current="page"' : active && active.startsWith(n.key + ':') ? ' aria-current="true"' : '';
          return `<li><a href="${p}${n.href}"${cur}>${n.label}</a></li>`;
        }).join('\n        ')}
        <li class="mobile-cta"><button class="btn btn-primary" type="button" data-open-quick-call>Schedule Quick Call</button></li>
      </ul>
    </nav>

    <div class="nav-actions">
      <button class="btn btn-primary btn-sm" type="button" data-open-quick-call>Schedule Quick Call</button>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Buka menu">
        <span aria-hidden="true"></span>
      </button>
    </div>
  </div>
</header>`;
}

/* ---------- Footer ---------- */
function footer(p, active) {
  const cur = (key) => (active === key ? ' aria-current="page"' : '');
  return `<footer class="site-footer">
  <div class="container">
    <div class="f-top">
      <div class="f-brand">
        <!-- Logo utama (dengan tagline), versi putih untuk latar navy -->
        <a class="f-logo" href="${p || './'}" aria-label="PT Yasa Optima Daya Ecoclean, Your Optimal Daily Ecoclean. Ke Beranda">
          <img src="${p}assets/logo-yode-mark-white.png" width="152" height="171" alt="" loading="lazy">
          <span class="brand-text" aria-hidden="true"><span class="b1 wordmark">PT YASA OPTIMA DAYA</span><span class="b2 wordmark">ECOCLEAN</span><span class="b3 wordmark">YOUR OPTIMAL DAILY ECOCLEAN</span></span>
        </a>
        <p>PT Yasa Optima Daya Ecoclean (YODE) menyediakan tenaga kebersihan dan layanan deep cleaning untuk bisnis, fasilitas kesehatan, dan fasilitas umum.</p>
        <button class="btn btn-accent btn-sm" type="button" data-open-quick-call>Schedule Quick Call</button>
      </div>
      <div class="f-col">
        <h2>Layanan</h2>
        <ul>
          ${products.map((x) => `<li><a href="${p}layanan/${x.slug}/"${cur('layanan:' + x.slug)}>${x.title}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div class="f-col">
        <h2>Perusahaan</h2>
        <ul>
          ${nav.map((n) => `<li><a href="${p}${n.href}"${cur(n.key)}>${n.label}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div class="f-col f-contact">
        <h2>Kontak</h2>
        <!-- CATATAN INTERNAL: alamat dan kontak DUMMY (src/data/site.mjs), ganti dengan data asli PT YODE. -->
        <dl>
          <div><dt>Telepon</dt><dd>${company.phone}</dd></div>
          <div><dt>Email</dt><dd>${company.email}</dd></div>
          <div><dt>Alamat</dt><dd>${company.address}</dd></div>
          <div><dt>Jam kerja</dt><dd>${company.hours}</dd></div>
        </dl>
      </div>
    </div>
    <div class="f-bottom">
      <span>&copy; <span data-year>2026</span> ${company.legal}. Hak cipta dilindungi.</span>
      <!-- CATATAN INTERNAL: semua foto masih sementara dari Unsplash (Unsplash License). Ganti dengan foto asli PT YODE. -->
      <span>${company.tagline}</span>
    </div>
  </div>
</footer>`;
}

/* ---------- Dialog Quick Call ---------- */
const dialog = `<dialog class="quick-call" id="quick-call" aria-labelledby="qc-title" aria-describedby="qc-desc" data-lenis-prevent>
  <div class="qc-head">
    <div>
      <h2 id="qc-title">Schedule Quick Call</h2>
      <p id="qc-desc">Panggilan singkat 15 menit untuk memahami kebutuhan fasilitas Anda.</p>
    </div>
    <button class="qc-close" type="button" aria-label="Tutup" data-close-quick-call>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" stroke-width="2"/></svg>
    </button>
  </div>
  <div class="qc-body">
    <form id="qc-form" novalidate>
      <div class="form-grid">
        <div class="field">
          <label for="q-name">Nama</label>
          <input id="q-name" name="name" type="text" autocomplete="name" required aria-describedby="q-name-err">
          <p class="error" id="q-name-err"></p>
        </div>
        <div class="field">
          <label for="q-phone">Nomor telepon / WhatsApp</label>
          <input id="q-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required aria-describedby="q-phone-err">
          <p class="error" id="q-phone-err"></p>
        </div>
        <div class="field">
          <label for="q-company">Perusahaan / instansi</label>
          <input id="q-company" name="company" type="text" autocomplete="organization" required aria-describedby="q-company-err">
          <p class="error" id="q-company-err"></p>
        </div>
        <div class="field">
          <label for="q-time">Waktu yang nyaman untuk dihubungi</label>
          <select id="q-time" name="time" required aria-describedby="q-time-err">
            <option value="">Pilih waktu</option>
            <option>Pagi, 09.00 sampai 12.00</option>
            <option>Siang, 13.00 sampai 15.00</option>
            <option>Sore, 15.00 sampai 17.00</option>
          </select>
          <p class="error" id="q-time-err"></p>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-primary" type="submit"><span class="spinner" aria-hidden="true"></span><span class="btn-text">Jadwalkan panggilan</span></button>
      </div>
      <div class="form-status" role="status" aria-live="polite"></div>
    </form>
  </div>
</dialog>`;

/* ---------- Halaman lengkap ---------- */
export function page({ depth = 0, active, title, description, body }) {
  const p = '../'.repeat(depth);
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<link rel="icon" type="image/png" href="${p}assets/logo-yode-mark.png">
<script>
  // Tandai bahwa JS aktif agar elemen pembuka bisa disiapkan untuk animasi masuk.
  // Pengaman: jika GSAP gagal dimuat (CDN mati), kelas dicabut supaya konten tetap terlihat.
  document.documentElement.classList.add('js');
  setTimeout(function () { if (!window.gsap) document.documentElement.classList.remove('js'); }, 2500);
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<!-- Tipografi dari Brand & Logo Guidelines PT YODE: Montserrat Bold (utama, judul) + Inter Regular (sekunder, teks). -->
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${p}assets/css/site.css">
</head>
<body${active === 'home' ? ' class="page-home"' : ''}>
<!-- Dibuat oleh src/build.mjs. Jangan ubah file ini langsung: ubah sumber di folder src/, lalu jalankan node src/build.mjs -->
<a class="skip-link" href="#main">Langsung ke konten</a>

${header(p, active)}

<main id="main" tabindex="-1">
${body(p)}
</main>

${footer(p, active)}

${dialog}

<script src="${p}assets/js/site.js"></script>
<!-- GSAP + ScrollTrigger + Lenis (smooth scroll). defer: tidak memblokir render, dijalankan setelah HTML selesai diurai. -->
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js"></script>
<script defer src="${p}assets/js/motion.js"></script>
</body>
</html>
`;
}
