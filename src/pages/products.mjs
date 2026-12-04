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

export const productsPage = {
  path: 'layanan/',
  depth: 1,
  active: 'layanan',
  title: 'Layanan Kebersihan, Task Management, dan Client Management | PT YODE',
  description: 'Layanan pembersihan PT YODE, didukung Task Management dan Client Management. Tujuh layanan kebersihan untuk fasilitas kesehatan, kantor, ruang produksi makanan dan minuman, serta fasilitas umum: penempatan petugas harian dan deep cleaning.',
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
            <button class="btn btn-accent" type="button" data-open-quick-call>Schedule Quick Call</button>
            <a class="text-link" href="${p}contact/">Minta penawaran</a>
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

  <section class="l-cm" id="client-management" aria-labelledby="cm-title">
    <div class="container l-split l-split-flip">
      <figure class="media cut l-photo" data-reveal>
        <!-- Foto sementara (Unsplash License, Brooke Cagle). Ganti dengan foto tim YODE bersama klien. -->
        ${img({ id: '1543270123-d638cb5a49af', alt: 'Staf memeriksa catatan pekerjaan di tablet', pos: '42% 50%' }, { w: 900, ratio: 4 / 3, sizes: '(max-width: 900px) 100vw, 560px' })}
      </figure>
      <div class="l-copy" data-reveal-group>
        <h2 class="h-section" id="cm-title" data-reveal>Client Management</h2>
        <p class="lead" data-reveal>Kebutuhan, keluhan, dan evaluasi Anda ditangani lewat satu jalur yang jelas sejak awal kerja sama.</p>
        <!-- CATATAN INTERNAL: poin 1 dan 2 berasal dari alur kerja dan FAQ yang sudah ada di situs. Poin 3 menunggu data dari tim YODE. -->
        ${checks([
          'Rencana kerja tertulis: jadwal, jumlah petugas, dan ruang lingkup pekerjaan',
          'Keluhan dan permintaan tambahan dicatat dan ditindaklanjuti sebagai tugas',
          'Penanggung jawab akun dan jadwal evaluasi: <span class="fill">dilengkapi tim YODE</span>',
        ])}
      </div>
    </div>
  </section>

  ${ctaPanel(p, {
    title: 'Belum yakin layanan mana yang cocok?',
    text: 'Ceritakan fasilitas Anda dalam panggilan 15 menit. Kami bantu memilih bentuk layanan dan jadwal yang sesuai.',
  })}
`;
  },
};
