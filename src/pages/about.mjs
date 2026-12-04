import { company, sectors } from '../data/site.mjs';
import { crumbs, ctaPanel, img } from '../layout.mjs';

// Dua cara membaca YODE: nama resmi dan tagline dari Brand & Logo Guidelines.
const letters = [
  { l: 'Y', legal: 'Yasa', tag: 'Your', text: 'Rencana kerja disusun untuk fasilitas Anda, bukan paket yang sama untuk semua tempat.' },
  { l: 'O', legal: 'Optima', tag: 'Optimal', text: 'Hasil diukur dengan daftar periksa yang disepakati sejak awal, bukan perkiraan.' },
  { l: 'D', legal: 'Daya', tag: 'Daily', text: 'Kualitas yang sama setiap hari, tidak hanya saat ada inspeksi.' },
  { l: 'E', legal: 'Ecoclean', tag: 'Ecoclean', text: 'Produk pembersih yang lebih aman bagi penghuni ruangan dan lingkungan.' },
];

// CATATAN INTERNAL: alur kerja di bawah adalah DRAF dari langkah konsultasi di Beranda + TMS.
// Mohon dikonfirmasi tim operasional (terutama langkah survei lokasi).
const steps = [
  { t: 'Konsultasi kebutuhan', p: 'Kami mempelajari jenis fasilitas, luas area, jam operasional, dan standar yang Anda butuhkan.' },
  { t: 'Peninjauan lokasi', p: 'Tim meninjau lokasi untuk memetakan area, titik kritis, dan kebutuhan peralatan.' },
  { t: 'Rencana kerja dan penawaran', p: 'Anda menerima jadwal, jumlah petugas, ruang lingkup, dan penawaran tertulis.' },
  { t: 'Penempatan tim', p: 'Petugas terlatih mulai bekerja dengan prosedur yang disusun khusus untuk fasilitas Anda.' },
  { t: 'Pemantauan dan laporan', p: 'Setiap tugas tercatat di Task Management System PT YODE dan bisa Anda pantau.' },
];

export const about = {
  path: 'about-us/',
  depth: 1,
  active: 'about',
  title: 'Tentang Kami | PT Yasa Optima Daya Ecoclean (YODE)',
  description: 'Mengenal PT Yasa Optima Daya Ecoclean (YODE): penyedia tenaga kebersihan dan deep cleaning untuk bisnis, fasilitas kesehatan, dan fasilitas umum.',
  body: (p) => `
  <section class="about-hero on-dark" aria-labelledby="about-title">
    <div class="container">
      ${crumbs(p, [{ label: 'Tentang Kami' }])}
      <div class="about-hero-grid">
        <div>
          <h1 class="h-page" id="about-title" data-hero>Tim kebersihan yang bekerja dengan sistem</h1>
        </div>
        <div>
          <p class="lead" data-hero>Tenaga kebersihan dan deep cleaning untuk bisnis, fasilitas kesehatan, dan fasilitas umum.</p>
          <div class="hero-actions" data-hero>
            <button class="btn btn-accent" type="button" data-open-quick-call>Schedule Quick Call</button>
            <a class="text-link" href="${p}produk/">Lihat produk &amp; layanan</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="bridge">
    <div class="container">
      <!-- Foto sementara (Unsplash License). Ganti dengan foto tim PT YODE di lokasi kerja. -->
      <figure class="media cut" data-hero="media">
        ${img({ id: '1759547021596-006943692ebe', alt: 'Petugas kebersihan mengepel pelataran basah di depan gedung berdinding kaca', pos: '50% 55%' }, { w: 1400, ratio: 21 / 8, sizes: '(max-width: 1200px) 100vw, 1200px', eager: true })}
      </figure>
    </div>
  </div>

  <section class="profile" aria-labelledby="profile-title">
    <div class="container profile-grid">
      <div class="profile-copy" data-reveal-group>
        <h2 class="h-section" id="profile-title" data-reveal>Satu mitra untuk kebersihan harian dan pekerjaan besar</h2>
        <p class="big" data-reveal>${company.legal} (YODE) menyediakan tenaga kebersihan harian dan layanan deep cleaning untuk tempat kerja yang tidak boleh berhenti beroperasi.</p>
        <p data-reveal>Kami bekerja di klinik, kantor, dapur produksi, gym, sekolah, dan gedung pertunjukan. Setiap tempat punya risiko dan jam sibuknya sendiri, jadi setiap rencana kerja kami susun dari kondisi lokasinya.</p>
        <p data-reveal>Pekerjaan kami dicatat di Task Management System PT YODE, sehingga pengelola fasilitas tahu area mana yang sudah dikerjakan, kapan, dan oleh siapa.</p>
      </div>
      <dl class="facts" data-reveal-group>
        <div data-reveal><dt>Nama resmi</dt><dd>${company.legal}</dd></div>
        <div data-reveal><dt>Nama singkat</dt><dd>YODE</dd></div>
        <div data-reveal><dt>Bidang layanan</dt><dd>Tenaga kebersihan dan general / deep cleaning</dd></div>
        <div data-reveal><dt>Pengalaman</dt><dd>10+ tahun</dd></div>
        <!-- CATATAN INTERNAL: tahun berdiri belum tersedia. -->
        <div data-reveal><dt>Berdiri</dt><dd><span class="fill">tahun berdiri</span></dd></div>
        <div data-reveal><dt>Kantor</dt><dd>${company.city}</dd></div>
        <div data-reveal><dt>Sektor</dt><dd><a href="#sektor">Enam jenis tempat kerja</a></dd></div>
      </dl>
    </div>
  </section>

  <section class="name-sec" aria-labelledby="name-title">
    <div class="container">
      <div class="name-head" data-reveal-group>
        <h2 class="h-section" id="name-title" data-reveal>Dua cara membaca YODE</h2>
        <p class="lead" data-reveal>Nama resmi kami dan tagline kami berbagi empat huruf yang sama. Baris kedua adalah janji kami kepada setiap klien.</p>
      </div>
      <div class="name-grid" data-reveal-group="0.1">
        ${letters.map((x) => `
        <div class="name-col" data-reveal>
          <span class="name-letter" aria-hidden="true">${x.l}</span>
          <p class="name-pair"><span class="legal">${x.legal}</span><span class="tag">${x.tag}</span></p>
          <p>${x.text}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="process on-dark" aria-labelledby="process-title">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="h-section" id="process-title">Dari konsultasi pertama sampai laporan harian</h2>
        </div>
        <p class="lead">Lima langkah yang sama untuk setiap klien, dari klinik kecil sampai fasilitas produksi.</p>
      </div>
      <ol class="steps" data-reveal-group="0.1">
        ${steps.map((s, i) => `
        <li class="step" data-reveal>
          <span class="num" aria-hidden="true">0${i + 1}</span>
          <h3>${s.t}</h3>
          <p>${s.p}</p>
        </li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="sectors" id="sektor" aria-labelledby="sector-title">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="h-section" id="sector-title">Enam jenis tempat kerja yang kami layani</h2>
        </div>
        <p class="lead">Pilih sektor untuk melihat layanan yang paling relevan dengan fasilitas Anda.</p>
      </div>
      <ul class="sector-grid" data-reveal-group="0.06">
        ${sectors.map((s) => `
        <li data-reveal>
          <a class="sector" href="${p}produk/?sektor=${s.key}">
            ${img({ id: s.img, alt: s.alt }, { w: 640, ratio: 4 / 3, sizes: '(max-width: 640px) 100vw, (max-width: 900px) 50vw, 400px' })}
            <span class="sector-text"><b>${s.name}</b><span>${s.sub}</span><span class="go">Lihat layanan</span></span>
          </a>
        </li>`).join('')}
      </ul>
    </div>
  </section>

  ${ctaPanel(p, {
    title: 'Ceritakan fasilitas Anda, kami susun rencana kerjanya',
    text: 'Panggilan singkat 15 menit untuk memahami jenis tempat, luas area, dan jadwal yang Anda butuhkan.',
  })}
`,
};
