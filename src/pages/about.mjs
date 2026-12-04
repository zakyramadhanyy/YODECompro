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
            <a class="btn btn-accent" href="${p}layanan/">Lihat layanan</a>
            <a class="text-link" href="${p}contact/">Hubungi kami</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="bridge">
    <div class="container">
      <!-- Foto sementara (Unsplash License). Ganti dengan foto tim PT YODE di lokasi kerja. -->
      <figure class="media cut" data-hero="media">
        ${img({ id: '1437326300822-01d8f13c024f', alt: 'Petugas kebersihan mengepel lantai aula publik yang luas dan terang', pos: '50% 60%' }, { w: 1400, ratio: 21 / 8, sizes: '(max-width: 1200px) 100vw, 1200px', eager: true })}
      </figure>
    </div>
  </div>

  <section class="profile" aria-labelledby="profile-title">
    <div class="container profile-grid">
      <div class="profile-copy" data-reveal-group>
        <h2 class="h-section" id="profile-title" data-reveal>Mitra kebersihan untuk tempat kerja</h2>
        <p class="big" data-reveal>Tenaga kebersihan harian dan deep cleaning untuk klinik, kantor, dapur produksi, gym, sekolah, dan gedung pertunjukan. Setiap pekerjaan tercatat di sistem kami.</p>
      </div>
      <dl class="facts" data-reveal-group>
        <div data-reveal><dt>Nama resmi</dt><dd>${company.legal}</dd></div>
        <div data-reveal><dt>Nama singkat</dt><dd>YODE</dd></div>
        <div data-reveal><dt>Bidang layanan</dt><dd>Tenaga kebersihan dan general / deep cleaning</dd></div>
        <div data-reveal><dt>Pengalaman</dt><dd>10+ tahun</dd></div>
        <!-- CATATAN INTERNAL: tahun berdiri DUMMY, samakan dengan akta pendirian. -->
        <div data-reveal><dt>Berdiri</dt><dd>2016</dd></div>
        <div data-reveal><dt>Kantor</dt><dd>${company.city}</dd></div>
        <div data-reveal><dt>Sektor</dt><dd><a href="#sektor">Enam jenis tempat kerja</a></dd></div>
      </dl>
    </div>
  </section>

  <section class="name-sec" aria-labelledby="name-title">
    <div class="container">
      <div class="name-head" data-reveal-group>
        <h2 class="h-section" id="name-title" data-reveal>Arti nama YODE</h2>
        <p class="lead" data-reveal>Empat huruf YODE adalah janji kami kepada setiap klien.</p>
      </div>
      <div class="name-grid" data-reveal-group="0.1">
        ${letters.map((x) => `
        <div class="name-col" data-reveal>
          <span class="name-letter" aria-hidden="true">${x.l}</span>
          <p class="name-pair"><span class="tag">${x.tag}</span></p>
          <p>${x.text}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="vm" id="visi-misi" aria-labelledby="vm-title">
    <!-- CATATAN INTERNAL: visi dan misi di bawah adalah DRAF dari tim konten. Mohon dikonfirmasi manajemen PT YODE. -->
    <div class="container">
      <h2 class="h-section" id="vm-title" data-reveal>Visi dan misi</h2>
      <div class="vm-grid">
        <div class="vm-visi" data-reveal-group>
          <h3 class="vm-label" data-reveal>Visi</h3>
          <p class="vm-text" data-reveal>Menjadi mitra kebersihan yang dipercaya pengelola fasilitas di Indonesia, dengan hasil kerja yang konsisten dan dapat dipantau setiap hari.</p>
        </div>
        <div class="vm-misi" data-reveal-group>
          <h3 class="vm-label" data-reveal>Misi</h3>
          <ol class="vm-list">
            ${[
              'Menempatkan petugas terlatih dengan prosedur yang disusun untuk setiap jenis fasilitas.',
              'Mencatat setiap pekerjaan di Task Management System agar klien bisa memantau hasilnya.',
              'Memakai produk pembersih yang lebih aman bagi penghuni ruangan dan lingkungan.',
              'Menjaga komunikasi yang jelas dengan klien, dari rencana kerja sampai evaluasi.',
            ].map((t, i) => `<li data-reveal><span class="num" aria-hidden="true">0${i + 1}</span><span>${t}</span></li>`).join('\n            ')}
          </ol>
        </div>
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
          <a class="sector" href="${p}layanan/#pembersihan">
            ${img({ id: s.img, alt: s.alt }, { w: 640, ratio: 4 / 3, sizes: '(max-width: 640px) 100vw, (max-width: 900px) 50vw, 400px' })}
            <span class="sector-text"><b>${s.name}</b><span>${s.sub}</span><span class="go">Lihat layanan</span></span>
          </a>
        </li>`).join('')}
      </ul>
    </div>
  </section>

  <section class="legal-sec" id="legalitas" aria-labelledby="legal-title">
    <!-- CATATAN INTERNAL: SEMUA NOMOR DI BAWAH ADALAH DUMMY untuk tata letak. Wajib diganti dengan data dari dokumen legalitas resmi sebelum terbit. -->
    <div class="container legal-grid">
      <div class="legal-head" data-reveal-group>
        <h2 class="h-section" id="legal-title" data-reveal>Legalitas dan sertifikasi</h2>
        <p class="lead" data-reveal>Data badan usaha dan sertifikasi PT YODE untuk kebutuhan administrasi dan pengadaan.</p>
        <!-- CATATAN INTERNAL: sertifikasi dari pemilik (ISO 9001 dan ISO 45001). Lengkapi nomor sertifikat, lembaga sertifikasi,
             dan masa berlaku bila ingin ditampilkan. -->
        <ul class="certs" aria-label="Sertifikasi">
          <li data-reveal><span class="cert-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg></span><span><b>ISO 9001</b>Sistem manajemen mutu</span></li>
          <li data-reveal><span class="cert-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg></span><span><b>ISO 45001</b>Sistem manajemen keselamatan dan kesehatan kerja (K3)</span></li>
        </ul>
      </div>
      <dl class="facts" data-reveal-group>
        <div data-reveal><dt>Nama badan usaha</dt><dd>${company.legal}</dd></div>
        <div data-reveal><dt>Bentuk badan usaha</dt><dd>Perseroan Terbatas (PT)</dd></div>
        <div data-reveal><dt>Nomor Induk Berusaha (NIB)</dt><dd>9120 1034 5678 2</dd></div>
        <div data-reveal><dt>NPWP perusahaan</dt><dd>0123 4567 8901 2000</dd></div>
        <div data-reveal><dt>Akta pendirian</dt><dd>No. 12, tanggal 14 Maret 2016</dd></div>
        <div data-reveal><dt>Pengesahan Kemenkumham</dt><dd>AHU-0012345.AH.01.01.Tahun 2016</dd></div>
        <div data-reveal><dt>KBLI</dt><dd>81210, aktivitas kebersihan umum bangunan</dd></div>
        <div data-reveal><dt>Sertifikasi</dt><dd>ISO 9001 dan ISO 45001</dd></div>
        <div data-reveal><dt>Alamat terdaftar</dt><dd>${company.address}</dd></div>
      </dl>
    </div>
  </section>

  ${ctaPanel(p, {
    title: 'Ceritakan fasilitas Anda, kami susun rencana kerjanya',
    text: 'Ceritakan jenis tempat, luas area, dan jadwal yang Anda butuhkan. Kami susun rencana kerja dan penawaran tertulis.',
  })}
`,
};
