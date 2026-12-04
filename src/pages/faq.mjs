import { company } from '../data/site.mjs';
import { crumbs, ctaPanel, accordion, icon, img } from '../layout.mjs';

// CATATAN INTERNAL: jawaban disusun dari informasi yang sudah ada di situs (layanan, sektor, alur konsultasi,
// TMS, produk ramah lingkungan). Wilayah layanan belum tersedia dan ditandai sebagai isian.
export const faqGroups = [
  {
    id: 'layanan', title: 'Layanan', items: [
      { id: 'jenis-layanan', q: 'Layanan apa saja yang disediakan PT YODE?', a: 'Ada tujuh layanan dalam dua bentuk kerja sama: penempatan tenaga kebersihan harian dan general / deep cleaning per proyek. <a href="../layanan/">Lihat daftar lengkapnya</a>.' },
      { id: 'beda-layanan', q: 'Apa beda tenaga kebersihan harian dan deep cleaning?', a: 'Tenaga kebersihan harian ditempatkan rutin di lokasi Anda untuk menjaga kebersihan sehari-hari. Deep cleaning adalah pembersihan menyeluruh per proyek, misalnya setelah renovasi atau saat fasilitas tutup.' },
      { id: 'sektor', q: 'Jenis tempat kerja apa saja yang dilayani?', a: 'Kami melayani enam jenis tempat kerja: Education, Medical, Hospitality, Fitness, Theater, dan Office. <a href="../about-us/#sektor">Lihat sektor yang kami layani</a>.' },
      { id: 'kombinasi', q: 'Apakah dua jenis layanan bisa digabung?', a: 'Bisa. Kombinasi petugas harian dan deep cleaning berkala membantu menjaga kebersihan rutin sekaligus menangani area yang lebih berat.' },
    ],
  },
  {
    id: 'penawaran', title: 'Penawaran & biaya', items: [
      { id: 'cara-penawaran', q: 'Bagaimana cara mendapatkan penawaran?', a: 'Isi <a href="../contact/">formulir kontak</a> atau jadwalkan panggilan singkat 15 menit. Tim kami menghubungi Anda untuk memahami kebutuhan, lalu Anda menerima rencana kerja dan penawaran tertulis.' },
      { id: 'informasi', q: 'Informasi apa yang perlu saya siapkan?', a: 'Jenis tempat, perkiraan luas area, dan jadwal yang Anda butuhkan sudah cukup untuk memulai. Foto atau denah lokasi akan membantu, tetapi tidak wajib.' },
      { id: 'biaya', q: 'Bagaimana biaya layanan dihitung?', a: 'Biaya dihitung dari jenis fasilitas, luas area, jumlah petugas atau tim, frekuensi pekerjaan, dan jam kerja. Rinciannya tercantum di penawaran tertulis.' },
      { id: 'peninjauan', q: 'Apakah lokasi ditinjau sebelum penawaran dibuat?', a: 'Untuk sebagian besar kebutuhan, tim kami meninjau lokasi agar jumlah petugas, alat, dan jadwal bisa dihitung dengan tepat. Waktu peninjauan diatur bersama Anda.' },
    ],
  },
  {
    id: 'petugas', title: 'Petugas & standar kerja', items: [
      { id: 'pelatihan', q: 'Apakah petugas sudah terlatih?', a: 'Ya. Tenaga kebersihan kami terlatih dan bersertifikat, dan dibekali prosedur kerja untuk setiap jenis fasilitas, misalnya area medis atau ruang produksi makanan.' },
      { id: 'produk', q: 'Produk pembersih apa yang dipakai?', a: 'Kami memakai produk pembersih yang lebih aman bagi penghuni ruangan dan lingkungan. Untuk area dengan standar khusus, jenis produk disesuaikan dengan aturan fasilitas Anda.' },
      { id: 'peralatan', q: 'Siapa yang menyediakan peralatan dan bahan?', a: 'Kebutuhan peralatan dan bahan dibahas saat penyusunan rencana kerja, lalu dicantumkan dengan jelas di penawaran.' },
    ],
  },
  {
    id: 'pemantauan', title: 'Jadwal & pemantauan', items: [
      { id: 'tms', q: 'Bagaimana saya memantau pekerjaan petugas?', a: 'Setiap tugas tercatat di Task Management System PT YODE. Anda bisa melihat area mana yang sudah dikerjakan, kapan, dan oleh siapa.' },
      { id: 'jam-kerja', q: 'Apakah petugas bisa bekerja di luar jam operasional?', a: 'Bisa. Jadwal disesuaikan dengan fasilitas Anda, misalnya sebelum kantor buka, di luar jam belajar, di antara jadwal pertunjukan, atau saat produksi berhenti.' },
      { id: 'wilayah', q: 'Di wilayah mana PT YODE melayani?', a: `Kantor kami berada di ${company.city}. Wilayah layanan: <span class="fill">daftar kota atau wilayah layanan</span>.` },
      { id: 'keluhan', q: 'Bagaimana jika ada keluhan atau permintaan tambahan?', a: 'Sampaikan melalui <a href="../contact/">halaman kontak</a> atau kontak yang tercantum di rencana kerja Anda. Permintaan tambahan dicatat sebagai tugas di Task Management System.' },
    ],
  },
];

export const faqPage = {
  path: 'faq/',
  depth: 1,
  active: 'faq',
  title: 'FAQ: Pertanyaan yang Sering Diajukan | PT YODE',
  description: 'Jawaban atas pertanyaan umum tentang layanan kebersihan PT YODE: jenis layanan, penawaran dan biaya, petugas, produk, jadwal, dan pemantauan pekerjaan.',
  body: (p) => {
    const total = faqGroups.reduce((n, g) => n + g.items.length, 0);
    return `
  <section class="ar-hero faq-hero on-dark" aria-labelledby="faq-title">
    <!-- Foto sementara (Unsplash License). Ganti dengan foto tim YODE. -->
    <figure class="ar-hero-media" data-hero="media">${img({ id: '1785381523158-86cbb796ef2b', alt: '', pos: '50% 50%' }, { w: 1920, ratio: 16 / 9, sizes: '100vw', eager: true })}</figure>
    <div class="container ar-hero-inner">
      ${crumbs(p, [{ label: 'FAQ' }])}
      <div class="ar-hero-copy faq-hero-copy">
        <h1 class="h-page" id="faq-title" data-hero>FAQ: pertanyaan yang sering diajukan</h1>
        <p class="lead" data-hero>${total} jawaban singkat tentang layanan, penawaran, petugas, dan cara kami melaporkan pekerjaan.</p>
      </div>
    </div>
  </section>

  <div class="container faq-layout">
    <nav class="faq-nav" aria-labelledby="faq-nav-title" data-spy>
      <h2 id="faq-nav-title">Kategori</h2>
      <ol>
        ${faqGroups.map((g) => `<li><a href="#${g.id}"><span>${g.title}</span><span class="n">${g.items.length}</span></a></li>`).join('\n        ')}
      </ol>
    </nav>
    <div class="faq-groups">
      <form class="search faq-search" role="search" onsubmit="return false">
        <label class="visually-hidden" for="faq-search">Cari pertanyaan</label>
        <input id="faq-search" type="search" autocomplete="off" placeholder="Cari pertanyaan">
          ${icon.search}
        <button class="clear" type="button" aria-label="Hapus pencarian" hidden>${icon.close}</button>
      </form>
      <p class="result-count" data-result-count aria-live="polite"></p>
      ${faqGroups.map((g) => `
      <section class="faq-group" id="${g.id}" aria-labelledby="${g.id}-title" data-reveal-group>
        <h2 id="${g.id}-title" data-reveal>${g.title}</h2>
        <div data-reveal>${accordion(g.items)}</div>
      </section>`).join('')}
      <div class="empty" data-empty hidden>
        <h2>Tidak ada pertanyaan yang cocok dengan <span data-empty-query>pencarian ini</span></h2>
        <p>Coba kata kunci lain, atau tanyakan langsung kepada tim kami. Kami menjawab pada hari kerja, ${company.hours.toLowerCase()}.</p>
        <button class="btn btn-quiet btn-sm" type="button" data-reset>Tampilkan semua pertanyaan</button>
      </div>
    </div>
  </div>

  ${ctaPanel(p, {
    title: 'Pertanyaan Anda belum terjawab?',
    text: 'Tanyakan langsung kepada tim kami melalui panggilan singkat, atau kirim pesan lewat halaman kontak.',
    secondary: { href: `${p}contact/`, label: 'Kirim pertanyaan' },
  })}
`;
  },
};
