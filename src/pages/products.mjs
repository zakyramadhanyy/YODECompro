import { sectorName, types } from '../data/site.mjs';
import { products } from '../data/products.mjs';
import { crumbs, ctaPanel, img, icon, checks } from '../layout.mjs';

// Satu baris layanan. Seluruh baris bisa diklik lewat tautan judul (tautan "melebar").
export function productRow(p, x, { base = 'layanan/', thumb = 200, h = 'h3' } = {}) {
  return `<li class="p-row" data-type="${x.type}" data-sectors="${x.sectors.join(' ')}" data-reveal>
          <div class="media p-thumb">${img(x.img, { w: Math.round(thumb * 1.6), ratio: 4 / 3, sizes: `(max-width: 640px) 96px, ${thumb}px` })}</div>
          <div class="p-row-body">
            <${h}><a class="stretch" href="${p}${base}${x.slug}/">${x.title}</a></${h}>
            <p>${x.summary}</p>
            <ul class="tags" aria-label="Sektor">${x.sectors.map((s) => `<li>${sectorName[s]}</li>`).join('')}</ul>
          </div>
          <span class="p-arrow" aria-hidden="true">${icon.arrow}</span>
        </li>`;
}

// Logo klien (Wikimedia Commons). Urutan = urutan tampil di barisan logo yang bergerak.
const clientLogos = [
  { name: 'Bank Mandiri', path: 'a/ad/Bank_Mandiri_logo_2016.svg' },
  { name: 'Bank Central Asia (BCA)', path: '5/5c/Bank_Central_Asia.svg' },
  { name: 'Bank Rakyat Indonesia (BRI)', path: '6/68/BANK_BRI_logo.svg' },
  { name: 'Bank Negara Indonesia (BNI)', path: 'f/f0/Bank_Negara_Indonesia_logo_(2004).svg' },
  { name: 'Bank Indonesia', path: '1/1a/Bankindonesialogo.svg' },
];

export const productsPage = {
  path: 'layanan/',
  depth: 1,
  active: 'layanan',
  title: 'Layanan Kebersihan dan Task Management | PT YODE',
  description: 'Layanan pembersihan PT YODE, didukung Task Management. Tujuh layanan kebersihan untuk fasilitas kesehatan, kantor, ruang produksi makanan dan minuman, serta fasilitas umum: penempatan petugas harian dan deep cleaning.',
  body: (p) => {
    return `
  <section class="l-hero on-dark" aria-labelledby="layanan-title">
    <!-- Foto sementara (Unsplash License). Ganti dengan foto tim YODE di lokasi klien. -->
    <figure class="l-hero-media" data-hero="media">${img({ id: '1665541533090-e4ab62abe04f', alt: '', pos: '50% 55%' }, { w: 1920, ratio: 16 / 9, sizes: '100vw', eager: true })}</figure>
    <div class="container l-hero-inner">
      ${crumbs(p, [{ label: 'Layanan' }])}
      <div class="l-hero-grid">
        <div class="l-hero-copy">
          <h1 class="h-page" id="layanan-title" data-hero>Layanan kebersihan untuk fasilitas Anda</h1>
          <p class="lead" data-hero>Petugas terlatih di lokasi, pekerjaan yang tercatat, dan satu jalur komunikasi yang jelas.</p>
          <div class="hero-actions" data-hero>
            <a class="btn btn-accent" href="${p}contact/">Minta penawaran</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="l-section" id="pembersihan" aria-labelledby="pembersihan-title">
  <div class="container l-section-head">
    <h2 class="h-section" id="pembersihan-title">Layanan pembersihan</h2>
    <p class="lead">Dua bentuk kerja sama: petugas yang ditempatkan rutin di lokasi Anda, atau pembersihan menyeluruh per proyek.</p>
  </div>
  <div class="container">

    <div class="p-catalog">
      ${['tenaga', 'deep'].map((t) => `
      <section class="p-group" data-type="${t}" aria-labelledby="g-${t}">
        <div class="p-group-head" data-reveal-group>
          <h3 id="g-${t}" data-reveal>${types[t].name}</h3>
          <p data-reveal>${types[t].text}</p>
        </div>
        <ul class="p-list" data-reveal-group="0.08">
        ${products.filter((x) => x.type === t).map((x) => productRow(p, x, { h: 'h4' })).join('\n        ')}
        </ul>
      </section>`).join('')}

    </div>
  </div>
  </section>

  <section class="l-tms on-dark" id="task-management" aria-labelledby="tms-title">
    <div class="container l-split">
      <div class="l-copy" data-reveal-group>
        <h2 class="h-section" id="tms-title" data-reveal>Task Management</h2>
        <p class="lead" data-reveal>Task Management System PT YODE menjadwalkan, memantau, dan mencatat setiap tugas kebersihan di lokasi Anda.</p>
        ${checks([
          'Jadwal tugas disusun per area dan per shift',
          'Anda bisa melihat area mana yang sudah dikerjakan, kapan, dan oleh siapa',
          'Permintaan tambahan dicatat sebagai tugas baru, lalu dipantau sampai selesai',
        ])}
      </div>
      <!-- Foto sementara (Unsplash License, Jakub Żerdzicki). Ganti dengan tangkapan layar asli Task Management System PT YODE (rasio 16:10). -->
      <figure class="media cut l-photo l-photo-wide" data-reveal>
        ${img({ id: '1754548930574-6a995e5eb5a7', alt: 'Tangan mencentang daftar tugas di layar tablet dengan stylus', pos: '50% 45%' }, { w: 1000, ratio: 16 / 10, sizes: '(max-width: 900px) 100vw, 600px' })}
      </figure>
    </div>
  </section>

  <section class="l-clients" id="klien" aria-labelledby="clients-title">
    <!-- CATATAN INTERNAL: daftar klien sesuai arahan pemilik. Pastikan setiap bank memang klien PT YODE dan
         sudah memberi izin logonya dipakai sebelum terbit. Logo dari Wikimedia Commons (logo teks/merek dagang pemiliknya). -->
    <div class="container l-clients-head">
      <h2 class="h-section" id="clients-title">Klien PT YODE</h2>
      <p class="lead">Perusahaan dan lembaga yang mempercayakan kebersihan fasilitasnya kepada kami.</p>
    </div>
    <div class="logo-marquee">
      <ul class="logo-track">
        ${[...clientLogos, ...clientLogos].map((l, i) => `<li${i >= clientLogos.length ? ' aria-hidden="true"' : ''}><img src="https://upload.wikimedia.org/wikipedia/commons/${l.path}" alt="${i >= clientLogos.length ? '' : l.name}" height="48" loading="lazy" decoding="async"></li>`).join('\n        ')}
      </ul>
    </div>
  </section>

  ${ctaPanel(p, {
    title: 'Belum yakin layanan mana yang cocok?',
    text: 'Ceritakan fasilitas Anda kepada tim kami. Kami bantu memilih bentuk layanan dan jadwal yang sesuai.',
  })}
`;
  },
};
