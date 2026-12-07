// Peta konten CMS: setiap halaman website, section-nya, dan field yang bisa diubah.
// Disusun dari struktur website PT YODE (lihat src/pages/). Setiap field menunjuk ke data di content/*.json.
//
// Jenis field: text, textarea, number, toggle, select, multiselect, image, richtext, date, slug,
//              list (daftar teks), items (daftar objek; edit lewat modal atau langsung), note (keterangan saja)

const seo = (base = 'seo') => ({
  id: 'seo', label: 'SEO halaman', desc: 'Judul dan deskripsi yang tampil di tab browser dan hasil pencarian Google. Tidak terlihat di halaman.',
  fields: [
    { key: `${base}.title`, type: 'text', label: 'Judul halaman (tab browser)', help: 'Idealnya 50 sampai 60 karakter.', max: 70 },
    { key: `${base}.description`, type: 'textarea', label: 'Deskripsi untuk mesin pencari', help: 'Ringkasan 1 sampai 2 kalimat, idealnya 120 sampai 160 karakter.', max: 170, rows: 3 },
  ],
});
const cta = (base, where) => ({
  id: base.replace(/\./g, '-'), label: 'Panel ajakan (CTA) penutup', desc: `Panel biru tua di bagian bawah ${where}. Tombolnya membuka halaman Kontak.`, selector: '.cta-band',
  fields: [
    { key: `${base}.title`, type: 'text', label: 'Judul panel', max: 70 },
    { key: `${base}.text`, type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 180 },
    { key: `${base}.buttonLabel`, type: 'text', label: 'Teks tombol', max: 32 },
  ],
});
const linkHelp = 'Alamat tujuan di website ini, misalnya contact/ atau layanan/. Bisa juga alamat lengkap https://...';

export const NAV = [
  { group: null, items: [{ id: 'dashboard', label: 'Ringkasan', icon: 'home' }] },
  {
    group: 'Halaman website',
    items: [
      { id: 'home', label: 'Beranda', icon: 'page' },
      { id: 'about', label: 'Tentang Kami', icon: 'page' },
      { id: 'services-page', label: 'Layanan', icon: 'page' },
      { id: 'articles-page', label: 'Artikel', icon: 'page' },
      { id: 'faq', label: 'FAQ', icon: 'page' },
      { id: 'contact', label: 'Kontak', icon: 'page' },
    ],
  },
  {
    group: 'Koleksi konten',
    items: [
      { id: 'services', label: 'Daftar layanan', icon: 'list' },
      { id: 'articles', label: 'Daftar artikel', icon: 'doc' },
    ],
  },
  {
    group: 'Data bersama',
    items: [
      { id: 'site', label: 'Info perusahaan & kontak', icon: 'building' },
      { id: 'sectors', label: 'Sektor tempat kerja', icon: 'grid' },
    ],
  },
];

export const PAGES = {
  /* ================= BERANDA ================= */
  home: {
    type: 'page', doc: 'home', label: 'Beranda', url: '', desc: 'Halaman utama website: hero, statistik, sektor, keunggulan, testimoni, artikel terbaru, dan ajakan WhatsApp.',
    sections: [
      {
        id: 'hero', label: 'Hero (bagian paling atas)', desc: 'Foto penuh, judul besar, tombol utama, dan kartu kecil di kanan.', selector: '.hero',
        fields: [
          { key: 'hero.title', type: 'text', label: 'Judul utama', help: 'Kalimat pertama yang dibaca pengunjung. Maksimal sekitar 55 karakter agar muat 3 baris.', max: 70, required: true },
          { key: 'hero.lead', type: 'textarea', label: 'Kalimat penjelas', help: 'Satu kalimat di bawah judul.', rows: 2, max: 180 },
          { key: 'hero.image', type: 'image', label: 'Foto latar', help: 'Foto lanskap resolusi tinggi (minimal 1920 px). Foto otomatis digelapkan agar teks terbaca.' },
          { key: 'hero.buttonLabel', type: 'text', label: 'Teks tombol utama', max: 28 },
          { key: 'hero.buttonLink', type: 'text', label: 'Tujuan tombol utama', help: linkHelp },
          { key: 'hero.linkLabel', type: 'text', label: 'Teks tautan kedua', help: 'Tautan di samping tombol, menggulir ke section Sektor. Kosongkan untuk menyembunyikan.', max: 40 },
          { type: 'heading', label: 'Kartu kecil di kanan hero' },
          { key: 'hero.card.show', type: 'toggle', label: 'Tampilkan kartu', help: 'Kartu ini tidak tampil di layar HP.' },
          { key: 'hero.card.title', type: 'text', label: 'Judul kartu', max: 70 },
          { key: 'hero.card.image', type: 'image', label: 'Foto kartu', help: 'Foto lanskap kecil, rasio 4:3.' },
          { key: 'hero.card.link', type: 'text', label: 'Tujuan kartu', help: linkHelp },
        ],
      },
      {
        id: 'stats', label: 'Statistik', desc: 'Empat angka di dasar hero. Angka dihitung naik dengan animasi saat halaman dibuka.', selector: '.hero-foot',
        fields: [
          {
            key: 'stats', type: 'items', label: 'Angka', fixed: true, inline: true, itemTitle: (x) => `${x.value}${x.suffix || ''} ${x.label}`,
            fields: [
              { key: 'value', type: 'number', label: 'Angka', help: 'Hanya angka, misalnya 500.' },
              { key: 'suffix', type: 'text', label: 'Akhiran', help: 'Misalnya + atau %. Boleh dikosongkan.', max: 3 },
              { key: 'label', type: 'text', label: 'Keterangan', max: 30 },
            ],
          },
        ],
      },
      {
        id: 'workplaces', label: 'Sektor tempat kerja', desc: 'Judul section dengan enam tab sektor.', selector: '#workplaces',
        fields: [
          { key: 'workplaces.title', type: 'text', label: 'Judul section', max: 80 },
          { key: 'workplaces.servicesLabel', type: 'text', label: 'Label daftar layanan di tiap tab', max: 30 },
          { type: 'note', text: 'Isi tiap tab (nama sektor, foto, teks, layanan yang relevan, dan pesan WhatsApp) diatur di Data bersama › Sektor tempat kerja.', link: { to: 'sectors', label: 'Buka Sektor tempat kerja' } },
        ],
      },
      {
        id: 'advantages', label: 'Keunggulan kami', desc: 'Section biru tua: foto di kiri, satu keunggulan utama, dan tiga poin pendukung.', selector: '#keunggulan',
        fields: [
          { key: 'advantages.title', type: 'text', label: 'Judul section', max: 80 },
          { key: 'advantages.image', type: 'image', label: 'Foto di kiri', help: 'Foto potret atau persegi.' },
          { type: 'heading', label: 'Keunggulan utama (nomor 01)' },
          { key: 'advantages.featured.title', type: 'text', label: 'Judul', max: 50 },
          { key: 'advantages.featured.text', type: 'textarea', label: 'Penjelasan', rows: 3, max: 240 },
          {
            key: 'advantages.items', type: 'items', label: 'Poin pendukung (nomor 02 sampai 04)', fixed: true, inline: true, itemTitle: (x) => x.title,
            fields: [
              { key: 'title', type: 'text', label: 'Judul', max: 40 },
              { key: 'text', type: 'textarea', label: 'Penjelasan', rows: 2, max: 160 },
            ],
          },
        ],
      },
      {
        id: 'testimonials', label: 'Testimoni klien', desc: 'Kutipan klien. Testimoni pertama yang tayang tampil besar, sisanya di samping.', selector: '#testimoni',
        fields: [
          { key: 'testimonials.title', type: 'text', label: 'Judul section', max: 80 },
          { key: 'testimonials.lead', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 160 },
          {
            key: 'testimonials.items', type: 'items', label: 'Testimoni', status: true, addLabel: 'Tambah testimoni', itemTitle: (x) => x.name || 'Testimoni baru', itemSub: (x) => x.role,
            help: 'Gunakan hanya testimoni asli dengan izin klien. Section disembunyikan bila tidak ada testimoni yang tayang.',
            empty: () => ({ quote: '', name: '', role: '', status: 'draft' }),
            fields: [
              { key: 'quote', type: 'textarea', label: 'Kutipan', rows: 4, max: 220, required: true },
              { key: 'name', type: 'text', label: 'Nama', help: 'Misalnya Andini P. Inisial di lingkaran dibuat otomatis.', max: 40, required: true },
              { key: 'role', type: 'text', label: 'Jabatan dan organisasi', max: 60 },
              { key: 'status', type: 'status', label: 'Status' },
            ],
          },
        ],
      },
      {
        id: 'articles', label: 'Artikel terbaru', desc: 'Tiga kartu artikel terbaru yang tayang, diambil otomatis dari Daftar artikel.', selector: '#artikel',
        fields: [
          { key: 'articles.title', type: 'text', label: 'Judul section', max: 80 },
          { key: 'articles.lead', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 160 },
          { key: 'articles.buttonLabel', type: 'text', label: 'Teks tombol ke halaman Artikel', max: 28 },
          { type: 'note', text: 'Kartu artikel tidak dipilih manual: yang tampil selalu tiga artikel tayang dengan tanggal terbaru.', link: { to: 'articles', label: 'Buka Daftar artikel' } },
        ],
      },
      {
        id: 'cta', label: 'Ajakan chat WhatsApp', desc: 'Section hijau di bagian bawah Beranda.', selector: '#konsultasi',
        fields: [
          { key: 'cta.title', type: 'text', label: 'Judul', max: 70 },
          { key: 'cta.lead', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 180 },
          { key: 'cta.buttonLabel', type: 'text', label: 'Teks tombol', max: 32 },
          { key: 'cta.waMessage', type: 'textarea', label: 'Pesan awal WhatsApp', help: 'Teks yang otomatis terisi saat pengunjung menekan tombol. Nomor WhatsApp diambil dari Info perusahaan.', rows: 2 },
        ],
      },
      seo(),
    ],
  },

  /* ================= TENTANG KAMI ================= */
  about: {
    type: 'page', doc: 'about', label: 'Tentang Kami', url: 'about-us/', desc: 'Profil perusahaan, arti nama, visi misi, langkah kerja, sektor, legalitas, dan sertifikasi.',
    sections: [
      {
        id: 'hero', label: 'Hero dan foto lebar', desc: 'Judul halaman di latar biru tua, lalu foto lebar di bawahnya.', selector: '.about-hero',
        fields: [
          { key: 'hero.title', type: 'text', label: 'Judul halaman', max: 60, required: true },
          { key: 'hero.lead', type: 'textarea', label: 'Kalimat penjelas', rows: 2, max: 160 },
          { key: 'hero.buttonLabel', type: 'text', label: 'Teks tombol', max: 28 },
          { key: 'hero.buttonLink', type: 'text', label: 'Tujuan tombol', help: linkHelp },
          { key: 'hero.linkLabel', type: 'text', label: 'Teks tautan kedua', help: 'Kosongkan untuk menyembunyikan.', max: 30 },
          { key: 'hero.linkTarget', type: 'text', label: 'Tujuan tautan kedua', help: linkHelp },
          { key: 'hero.image', type: 'image', label: 'Foto lebar', help: 'Foto lanskap sangat lebar (rasio sekitar 21:8), minimal 1400 px.' },
        ],
      },
      {
        id: 'profile', label: 'Profil singkat', desc: 'Judul, paragraf profil, dan daftar fakta perusahaan di kanan.', selector: '.profile',
        fields: [
          { key: 'profile.title', type: 'text', label: 'Judul', max: 60 },
          { key: 'profile.text', type: 'textarea', label: 'Paragraf profil', rows: 4, max: 320 },
          {
            key: 'profile.facts', type: 'items', label: 'Fakta perusahaan', inline: true, addLabel: 'Tambah fakta', itemTitle: (x) => x.label,
            help: 'Fakta berlabel "Sektor" otomatis menjadi tautan ke daftar sektor di halaman ini.',
            empty: () => ({ label: '', value: '' }),
            fields: [
              { key: 'label', type: 'text', label: 'Label', max: 30 },
              { key: 'value', type: 'text', label: 'Isi', max: 80 },
            ],
          },
        ],
      },
      {
        id: 'name', label: 'Arti nama YODE', desc: 'Empat kolom huruf Y, O, D, E.', selector: '.name-sec',
        fields: [
          { key: 'name.title', type: 'text', label: 'Judul section', max: 60 },
          { key: 'name.lead', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 140 },
          {
            key: 'name.letters', type: 'items', label: 'Huruf', fixed: true, inline: true, itemTitle: (x) => `${x.letter}: ${x.word}`,
            fields: [
              { key: 'word', type: 'text', label: 'Kata', max: 20 },
              { key: 'text', type: 'textarea', label: 'Penjelasan', rows: 2, max: 140 },
            ],
          },
        ],
      },
      {
        id: 'vision', label: 'Visi dan misi', desc: 'Satu kalimat visi dan daftar misi bernomor.', selector: '#visi-misi',
        fields: [
          { key: 'visionMission.title', type: 'text', label: 'Judul section', max: 40 },
          { key: 'visionMission.vision', type: 'textarea', label: 'Visi', rows: 3, max: 220 },
          { key: 'visionMission.missions', type: 'list', label: 'Misi', addLabel: 'Tambah misi', max: 160, help: 'Satu misi per baris. Nomor dibuat otomatis.' },
        ],
      },
      {
        id: 'process', label: 'Langkah kerja', desc: 'Langkah bernomor di section biru tua.', selector: '.process',
        fields: [
          { key: 'process.title', type: 'text', label: 'Judul section', max: 70 },
          { key: 'process.lead', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 160 },
          {
            key: 'process.steps', type: 'items', label: 'Langkah', inline: true, addLabel: 'Tambah langkah', itemTitle: (x) => x.title,
            empty: () => ({ title: '', text: '' }),
            fields: [
              { key: 'title', type: 'text', label: 'Nama langkah', max: 40 },
              { key: 'text', type: 'textarea', label: 'Penjelasan', rows: 2, max: 160 },
            ],
          },
        ],
      },
      {
        id: 'sectors', label: 'Sektor yang dilayani', desc: 'Enam kartu foto sektor.', selector: '#sektor',
        fields: [
          { key: 'sectors.title', type: 'text', label: 'Judul section', max: 70 },
          { key: 'sectors.lead', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 160 },
          { key: 'sectors.linkLabel', type: 'text', label: 'Teks tautan di tiap kartu', max: 24 },
          { type: 'note', text: 'Nama, keterangan, dan foto sektor diatur di Data bersama › Sektor tempat kerja.', link: { to: 'sectors', label: 'Buka Sektor tempat kerja' } },
        ],
      },
      {
        id: 'legal', label: 'Legalitas dan sertifikasi', desc: 'Kartu sertifikasi di kiri dan data badan usaha di kanan.', selector: '#legalitas',
        fields: [
          { key: 'legal.title', type: 'text', label: 'Judul section', max: 60 },
          { key: 'legal.lead', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 160 },
          {
            key: 'legal.certifications', type: 'items', label: 'Sertifikasi', inline: true, addLabel: 'Tambah sertifikasi', itemTitle: (x) => x.name,
            empty: () => ({ name: '', description: '' }),
            fields: [
              { key: 'name', type: 'text', label: 'Nama sertifikasi', help: 'Misalnya ISO 9001.', max: 30 },
              { key: 'description', type: 'text', label: 'Keterangan', max: 80 },
            ],
          },
          {
            key: 'legal.facts', type: 'items', label: 'Data badan usaha', inline: true, addLabel: 'Tambah data', itemTitle: (x) => x.label,
            help: 'Isi sesuai dokumen legalitas resmi (NIB, NPWP, akta, dan lainnya).',
            empty: () => ({ label: '', value: '' }),
            fields: [
              { key: 'label', type: 'text', label: 'Label', max: 40 },
              { key: 'value', type: 'text', label: 'Isi', max: 100 },
            ],
          },
        ],
      },
      cta('cta', 'halaman Tentang Kami'),
      seo(),
    ],
  },

  /* ================= LAYANAN (HALAMAN) ================= */
  'services-page': {
    type: 'page', doc: 'services-page', label: 'Layanan', url: 'layanan/', desc: 'Halaman daftar layanan dan Task Management, serta teks yang sama di semua halaman detail layanan.',
    sections: [
      {
        id: 'hero', label: 'Hero', desc: 'Foto latar, judul, dan tombol di bagian atas halaman Layanan.', selector: '.l-hero',
        fields: [
          { key: 'hero.title', type: 'text', label: 'Judul halaman', max: 60, required: true },
          { key: 'hero.lead', type: 'textarea', label: 'Kalimat penjelas', rows: 2, max: 160 },
          { key: 'hero.buttonLabel', type: 'text', label: 'Teks tombol', help: 'Tombol membuka halaman Kontak.', max: 28 },
          { key: 'hero.image', type: 'image', label: 'Foto latar', help: 'Foto lanskap resolusi tinggi (minimal 1920 px).' },
        ],
      },
      {
        id: 'catalog', label: 'Daftar layanan pembersihan', desc: 'Judul daftar dan dua kelompok bentuk layanan.', selector: '#pembersihan',
        fields: [
          { key: 'catalog.title', type: 'text', label: 'Judul section', max: 60 },
          { key: 'catalog.lead', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 180 },
          { type: 'heading', label: 'Kelompok 1: Penempatan tenaga kebersihan' },
          { key: 'types.tenaga.name', type: 'text', label: 'Nama kelompok', max: 50 },
          { key: 'types.tenaga.short', type: 'text', label: 'Nama singkat', help: 'Tampil di ringkasan halaman detail layanan.', max: 30 },
          { key: 'types.tenaga.text', type: 'textarea', label: 'Penjelasan', rows: 2, max: 180 },
          { type: 'heading', label: 'Kelompok 2: General cleaning dan deep cleaning' },
          { key: 'types.deep.name', type: 'text', label: 'Nama kelompok', max: 50 },
          { key: 'types.deep.short', type: 'text', label: 'Nama singkat', max: 30 },
          { key: 'types.deep.text', type: 'textarea', label: 'Penjelasan', rows: 2, max: 180 },
          { type: 'note', text: 'Isi tiap layanan (judul, foto, ruang lingkup, dan lainnya) diatur di Koleksi konten › Daftar layanan.', link: { to: 'services', label: 'Buka Daftar layanan' } },
        ],
      },
      {
        id: 'tms', label: 'Task Management', desc: 'Section biru tua dengan poin dan foto.', selector: '#task-management',
        fields: [
          { key: 'tms.title', type: 'text', label: 'Judul section', max: 40 },
          { key: 'tms.lead', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 180 },
          { key: 'tms.points', type: 'list', label: 'Poin', addLabel: 'Tambah poin', max: 120 },
          { key: 'tms.image', type: 'image', label: 'Foto atau tangkapan layar', help: 'Idealnya tangkapan layar asli Task Management System, rasio 16:10.' },
        ],
      },
      cta('cta', 'halaman Layanan'),
      {
        id: 'detail', label: 'Teks di semua halaman detail layanan', desc: 'Judul section dan tombol yang sama di ketujuh halaman detail layanan.', previewUrl: 'first-service', selector: '.pd-scope',
        fields: [
          { key: 'detail.buttonLabel', type: 'text', label: 'Teks tombol di hero', max: 28 },
          { key: 'detail.monitoring', type: 'text', label: 'Isi kolom "Pemantauan"', max: 40 },
          { key: 'detail.scopeTitle', type: 'text', label: 'Judul section ruang lingkup', max: 50 },
          { key: 'detail.galleryTitle', type: 'text', label: 'Judul galeri foto', max: 40 },
          { key: 'detail.beforeAfterTitle', type: 'text', label: 'Judul galeri sebelum dan sesudah', max: 40 },
          { key: 'detail.galleryNote', type: 'text', label: 'Catatan kecil di galeri', help: 'Kosongkan bila foto sudah dokumentasi asli.', max: 100 },
          { key: 'detail.standardsTitle', type: 'text', label: 'Judul section cara kerja', max: 50 },
          { key: 'detail.standardsLead', type: 'textarea', label: 'Kalimat pendukung cara kerja', rows: 2, max: 140 },
          { key: 'detail.faqTitle', type: 'text', label: 'Judul section FAQ', max: 50 },
          { key: 'detail.relatedTitle', type: 'text', label: 'Judul layanan terkait', max: 40 },
          { type: 'heading', label: 'Panel CTA penutup di halaman detail' },
          { key: 'detail.cta.title', type: 'text', label: 'Judul panel', max: 70 },
          { key: 'detail.cta.text', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 180 },
          { key: 'detail.cta.buttonLabel', type: 'text', label: 'Teks tombol', max: 32 },
        ],
      },
      seo(),
    ],
  },

  /* ================= ARTIKEL (HALAMAN) ================= */
  'articles-page': {
    type: 'page', doc: 'articles', label: 'Artikel', url: 'artikel/', desc: 'Hero dan panel penutup halaman Artikel. Isi artikel dikelola di Daftar artikel.',
    sections: [
      {
        id: 'hero', label: 'Hero', desc: 'Foto latar dan judul halaman Artikel.', selector: '.ar-hero',
        fields: [
          { key: 'page.hero.title', type: 'text', label: 'Judul halaman', max: 60, required: true },
          { key: 'page.hero.lead', type: 'textarea', label: 'Kalimat penjelas', rows: 2, max: 160 },
          { key: 'page.hero.image', type: 'image', label: 'Foto latar', help: 'Foto lanskap resolusi tinggi (minimal 1920 px).' },
          { type: 'note', text: 'Daftar artikel, kategori, dan artikel utama diambil otomatis dari Daftar artikel (artikel terbaru tampil paling besar).', link: { to: 'articles', label: 'Buka Daftar artikel' } },
        ],
      },
      cta('page.cta', 'halaman Artikel'),
      {
        id: 'detail-cta', label: 'Panel CTA di halaman detail artikel', desc: 'Panel biru tua di bawah setiap artikel.', previewUrl: 'first-article', selector: '.cta-band',
        fields: [
          { key: 'page.detailCta.title', type: 'text', label: 'Judul panel', max: 70 },
          { key: 'page.detailCta.text', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 180 },
          { key: 'page.detailCta.buttonLabel', type: 'text', label: 'Teks tombol', max: 32 },
        ],
      },
      seo('page.seo'),
    ],
  },

  /* ================= FAQ ================= */
  faq: {
    type: 'page', doc: 'faq', label: 'FAQ', url: 'faq/', desc: 'Pertanyaan dan jawaban per kategori. Kategori tanpa pertanyaan tayang disembunyikan otomatis.',
    sections: (doc) => [
      {
        id: 'hero', label: 'Hero', desc: 'Foto latar dan judul halaman FAQ.', selector: '.faq-hero',
        fields: [
          { key: 'hero.title', type: 'text', label: 'Judul halaman', max: 60, required: true },
          { key: 'hero.lead', type: 'textarea', label: 'Kalimat penjelas', help: 'Tulis {jumlah} untuk menampilkan jumlah pertanyaan yang tayang secara otomatis.', rows: 2, max: 160 },
          { key: 'hero.image', type: 'image', label: 'Foto latar' },
        ],
      },
      ...doc.groups.map((g, i) => ({
        id: `group-${g.id}`, label: `Kategori: ${g.title}`, desc: `${g.items.length} pertanyaan. Urutan di sini sama dengan urutan di website.`, selector: `#${g.id}`,
        fields: [
          { key: `groups.${i}.title`, type: 'text', label: 'Nama kategori', max: 40 },
          {
            key: `groups.${i}.items`, type: 'items', label: 'Pertanyaan', status: true, addLabel: 'Tambah pertanyaan', itemTitle: (x) => x.q || 'Pertanyaan baru',
            empty: () => ({ id: '', q: '', a: '', status: 'draft' }),
            fields: [
              { key: 'q', type: 'text', label: 'Pertanyaan', max: 100, required: true },
              { key: 'a', type: 'richtext', simple: true, label: 'Jawaban', help: 'Singkat dan jelas. Bisa memakai huruf tebal dan tautan.' },
              { key: 'status', type: 'status', label: 'Status' },
            ],
          },
        ],
      })),
      cta('cta', 'halaman FAQ'),
      seo(),
    ],
  },

  /* ================= KONTAK ================= */
  contact: {
    type: 'page', doc: 'contact', label: 'Kontak', url: 'contact/', desc: 'Saluran kontak, formulir permintaan penawaran, peta lokasi, dan FAQ singkat.',
    sections: [
      {
        id: 'hero', label: 'Hero', desc: 'Foto latar dan judul halaman Kontak.', selector: '.ar-hero',
        fields: [
          { key: 'hero.title', type: 'text', label: 'Judul halaman', max: 60, required: true },
          { key: 'hero.lead', type: 'textarea', label: 'Kalimat penjelas', rows: 2, max: 160 },
          { key: 'hero.image', type: 'image', label: 'Foto latar' },
        ],
      },
      {
        id: 'intro', label: 'Saluran kontak dan langkah', desc: 'Judul di kiri, daftar kontak berikon, dan langkah setelah mengirim.', selector: '.contact-copy',
        fields: [
          { key: 'intro.title', type: 'text', label: 'Judul', max: 60 },
          { key: 'intro.lead', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 160 },
          { type: 'note', text: 'Telepon, WhatsApp, email, dan jam kerja diambil dari Info perusahaan & kontak.', link: { to: 'site', label: 'Buka Info perusahaan' } },
          { key: 'nextSteps.title', type: 'text', label: 'Judul kotak langkah', max: 50 },
          { key: 'nextSteps.steps', type: 'list', label: 'Langkah', addLabel: 'Tambah langkah', max: 120, help: 'Nomor dibuat otomatis.' },
        ],
      },
      {
        id: 'form', label: 'Formulir permintaan penawaran', desc: 'Teks di formulir. Kolom isian (nama, perusahaan, email, dan lainnya) tetap.', selector: '.form-panel',
        fields: [
          { key: 'form.title', type: 'text', label: 'Judul formulir', max: 40 },
          { key: 'form.note', type: 'textarea', label: 'Catatan di bawah judul', rows: 2, max: 140 },
          { key: 'form.areaOptions', type: 'list', label: 'Pilihan "Perkiraan luas area"', addLabel: 'Tambah pilihan', max: 40 },
          { key: 'form.messagePlaceholder', type: 'text', label: 'Contoh isian kolom catatan', max: 120 },
          { key: 'form.submitLabel', type: 'text', label: 'Teks tombol kirim', max: 28 },
          { key: 'form.privacyNote', type: 'text', label: 'Catatan privasi', max: 120 },
          { type: 'note', text: 'Pilihan "Jenis tempat kerja" dan "Layanan yang dibutuhkan" mengikuti Sektor tempat kerja dan Daftar layanan yang tayang.' },
        ],
      },
      {
        id: 'map', label: 'Peta lokasi kantor', desc: 'Peta Google Maps dengan kartu alamat.', selector: '#lokasi',
        fields: [
          { key: 'map.title', type: 'text', label: 'Judul section', max: 40 },
          { key: 'map.lead', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 140 },
          { key: 'map.cardTitle', type: 'text', label: 'Judul kartu alamat', max: 40 },
          { key: 'map.buttonLabel', type: 'text', label: 'Teks tombol petunjuk arah', max: 24 },
          { type: 'note', text: 'Alamat, jam kerja, dan titik peta diambil dari Info perusahaan & kontak.', link: { to: 'site', label: 'Buka Info perusahaan' } },
        ],
      },
      {
        id: 'faq', label: 'FAQ singkat', desc: 'Beberapa pertanyaan dari halaman FAQ di bagian bawah halaman Kontak.', selector: '.contact-faq',
        fields: [
          { key: 'faq.title', type: 'text', label: 'Judul section', max: 50 },
          { key: 'faq.lead', type: 'textarea', label: 'Kalimat pendukung', rows: 2, max: 140 },
          { key: 'faq.questions', type: 'multiselect', options: 'faq', label: 'Pertanyaan yang ditampilkan', help: 'Pilih 2 sampai 4 pertanyaan. Isinya diambil dari halaman FAQ.' },
        ],
      },
      seo(),
    ],
  },

  /* ================= INFO PERUSAHAAN ================= */
  site: {
    type: 'page', doc: 'site', label: 'Info perusahaan & kontak', url: 'contact/', desc: 'Data yang dipakai di banyak halaman sekaligus: footer, halaman Kontak, tombol WhatsApp, dan peta.',
    sections: [
      {
        id: 'identity', label: 'Identitas perusahaan', desc: 'Tampil di footer semua halaman.', selector: '.site-footer',
        fields: [
          { key: 'company.legal', type: 'text', label: 'Nama resmi perusahaan', max: 60, required: true },
          { key: 'company.short', type: 'text', label: 'Nama singkat', max: 20 },
          { key: 'company.tagline', type: 'text', label: 'Tagline', help: 'Tampil di pojok kanan bawah footer.', max: 40 },
          { key: 'footer.description', type: 'textarea', label: 'Deskripsi di footer', rows: 3, max: 200 },
        ],
      },
      {
        id: 'contact', label: 'Kontak', desc: 'Dipakai di footer, halaman Kontak, dan semua tombol WhatsApp.', selector: '.channels',
        fields: [
          { key: 'company.phone', type: 'text', label: 'Nomor telepon', max: 30 },
          { key: 'company.whatsapp', type: 'text', label: 'Nomor WhatsApp', help: 'Tulis lengkap dengan kode negara, misalnya +62 811 5550 1290. Dipakai untuk semua tombol WhatsApp.', max: 30 },
          { key: 'company.email', type: 'text', label: 'Email', max: 60 },
          { key: 'company.hours', type: 'text', label: 'Jam kerja', help: 'Misalnya Senin sampai Jumat, 08.00 sampai 17.00.', max: 60 },
        ],
      },
      {
        id: 'address', label: 'Alamat dan peta', desc: 'Alamat kantor dan titik di peta halaman Kontak.', selector: '#lokasi',
        fields: [
          { key: 'company.address', type: 'textarea', label: 'Alamat kantor', rows: 2, max: 160 },
          { key: 'company.city', type: 'text', label: 'Kota', help: 'Dipakai di fakta "Kantor" dan jawaban FAQ wilayah.', max: 40 },
          { key: 'company.mapQuery', type: 'text', label: 'Titik peta (Google Maps)', help: 'Alamat atau nama tempat yang dicari Google Maps untuk peta dan tombol petunjuk arah. Pastikan hasilnya benar di Google Maps.', max: 160 },
        ],
      },
    ],
  },

  /* ================= SEKTOR ================= */
  sectors: {
    type: 'collection', doc: 'sectors', label: 'Sektor tempat kerja', fixed: true, url: () => '',
    desc: 'Enam sektor yang dilayani. Dipakai di tab Beranda, kartu sektor Tentang Kami, label di Daftar layanan, dan pilihan formulir Kontak.',
    itemLabel: 'sektor', titleKey: 'name', sub: (x) => x.sub, image: (x) => x.image,
    tabs: [
      {
        id: 'main', label: 'Nama dan foto', selector: '#workplaces',
        fields: [
          { key: 'name', type: 'text', label: 'Nama sektor', max: 20, required: true },
          { key: 'sub', type: 'text', label: 'Keterangan singkat', help: 'Misalnya Sekolah dan kampus.', max: 40 },
          { key: 'image', type: 'image', label: 'Foto sektor', help: 'Foto lanskap rasio 4:3. Dipakai di tab Beranda dan kartu Tentang Kami.' },
        ],
      },
      {
        id: 'home', label: 'Isi tab di Beranda', selector: '#workplaces',
        fields: [
          { key: 'homeTitle', type: 'text', label: 'Judul di panel', max: 60 },
          { key: 'homeText', type: 'textarea', label: 'Penjelasan', rows: 3, max: 220 },
          { key: 'services', type: 'multiselect', options: 'services', label: 'Layanan yang relevan', help: 'Tampil sebagai daftar tautan di panel.' },
          { key: 'ctaLabel', type: 'text', label: 'Teks tautan WhatsApp', max: 50 },
          { key: 'waMessage', type: 'textarea', label: 'Pesan awal WhatsApp', rows: 2 },
        ],
      },
    ],
  },

  /* ================= DAFTAR LAYANAN ================= */
  services: {
    type: 'collection', doc: 'services', label: 'Daftar layanan', url: (x) => `layanan/${x.slug}/`,
    desc: 'Layanan sesuai daftar Product & Service. Setiap layanan punya halaman detail sendiri. Layanan berstatus Draf tidak tampil di website.',
    itemLabel: 'layanan', titleKey: 'title', status: true, image: (x) => x.image,
    sub: (x, ctx) => [ctx.types[x.type] || '', (x.sectors || []).map((s) => ctx.sectorName[s] || s).join(', ')].filter(Boolean).join(' · '),
    empty: () => ({
      slug: '', status: 'draft', type: 'tenaga', title: '', name: '', sectors: [], image: { src: '', alt: '', pos: '' }, heroImage: null,
      summary: '', lead: '', schedule: '', intro: '', scope: [{ title: '', items: [''] }], galleryType: 'gallery', gallery: [], beforeAfter: null,
      standards: [{ title: '', text: '' }], faqs: [], related: [],
    }),
    tabs: [
      {
        id: 'main', label: 'Informasi utama', selector: '.pd-hero',
        fields: [
          { key: 'title', type: 'text', label: 'Judul layanan', help: 'Tampil sebagai judul halaman, di daftar layanan, dan di footer.', max: 70, required: true },
          { key: 'name', type: 'text', label: 'Nama resmi', help: 'Nama lengkap sesuai daftar Product & Service (untuk catatan internal).', max: 100 },
          { key: 'slug', type: 'slug', from: 'title', label: 'Alamat halaman', help: 'Bagian akhir URL, misalnya layanan/deep-cleaning-pasca-renovasi/. Mengubahnya membuat tautan lama tidak berlaku.' },
          { key: 'status', type: 'status', label: 'Status' },
          { key: 'type', type: 'select', options: 'types', label: 'Bentuk layanan', help: 'Menentukan kelompok di halaman Layanan.' },
          { key: 'sectors', type: 'multiselect', options: 'sectors', label: 'Cocok untuk sektor', help: 'Tampil sebagai label di daftar layanan dan di ringkasan halaman detail.' },
          { key: 'summary', type: 'textarea', label: 'Ringkasan', help: 'Satu sampai dua kalimat untuk daftar layanan dan kartu layanan terkait.', rows: 2, max: 180 },
          { key: 'image', type: 'image', label: 'Foto utama', help: 'Dipakai sebagai thumbnail di daftar dan foto hero halaman detail.' },
        ],
      },
      {
        id: 'hero', label: 'Bagian atas halaman', selector: '.pd-hero',
        fields: [
          { key: 'lead', type: 'textarea', label: 'Kalimat penjelas di bawah judul', rows: 2, max: 200 },
          { key: 'schedule', type: 'text', label: 'Jadwal', help: 'Tampil di kolom "Jadwal" pada pita ringkasan.', max: 60 },
          { key: 'heroImage', type: 'image', optional: true, label: 'Foto hero khusus (opsional)', help: 'Kosongkan untuk memakai foto utama.' },
        ],
      },
      {
        id: 'scope', label: 'Ruang lingkup', selector: '.pd-scope',
        fields: [
          { key: 'intro', type: 'textarea', label: 'Kalimat pembuka ruang lingkup', rows: 3, max: 240 },
          {
            key: 'scope', type: 'items', label: 'Kelompok area', addLabel: 'Tambah kelompok', itemTitle: (x) => x.title || 'Kelompok baru', itemSub: (x) => `${(x.items || []).filter(Boolean).length} pekerjaan`,
            empty: () => ({ title: '', items: [''] }),
            fields: [
              { key: 'title', type: 'text', label: 'Nama kelompok', help: 'Misalnya Area pasien.', max: 40, required: true },
              { key: 'items', type: 'list', label: 'Pekerjaan', addLabel: 'Tambah pekerjaan', max: 90 },
            ],
          },
        ],
      },
      {
        id: 'gallery', label: 'Galeri', selector: '.pd-gallery-sec',
        fields: [
          { key: 'galleryType', type: 'select', label: 'Jenis galeri', options: [{ value: 'gallery', label: 'Galeri foto pekerjaan (1 foto besar + 2 foto)' }, { value: 'beforeAfter', label: 'Perbandingan sebelum dan sesudah' }] },
          {
            key: 'gallery', type: 'items', label: 'Foto galeri', max: 3, addLabel: 'Tambah foto', showIf: (x) => x.galleryType !== 'beforeAfter',
            itemTitle: (x) => x.caption || 'Foto', itemImage: (x) => x.image, help: 'Maksimal 3 foto. Foto pertama tampil besar.',
            empty: () => ({ image: { src: '', alt: '', pos: '' }, caption: '' }),
            fields: [
              { key: 'image', type: 'image', label: 'Foto' },
              { key: 'caption', type: 'text', label: 'Keterangan foto', max: 50 },
            ],
          },
          { type: 'heading', label: 'Sebelum', showIf: (x) => x.galleryType === 'beforeAfter' },
          { key: 'beforeAfter.before.image', type: 'image', label: 'Foto sebelum', showIf: (x) => x.galleryType === 'beforeAfter' },
          { key: 'beforeAfter.before.caption', type: 'text', label: 'Judul keterangan', max: 50, showIf: (x) => x.galleryType === 'beforeAfter' },
          { key: 'beforeAfter.before.note', type: 'text', label: 'Detail keterangan', max: 80, showIf: (x) => x.galleryType === 'beforeAfter' },
          { type: 'heading', label: 'Sesudah', showIf: (x) => x.galleryType === 'beforeAfter' },
          { key: 'beforeAfter.after.image', type: 'image', label: 'Foto sesudah', showIf: (x) => x.galleryType === 'beforeAfter' },
          { key: 'beforeAfter.after.caption', type: 'text', label: 'Judul keterangan', max: 50, showIf: (x) => x.galleryType === 'beforeAfter' },
          { key: 'beforeAfter.after.note', type: 'text', label: 'Detail keterangan', max: 80, showIf: (x) => x.galleryType === 'beforeAfter' },
        ],
      },
      {
        id: 'standards', label: 'Cara kerja', selector: '.std',
        fields: [
          {
            key: 'standards', type: 'items', label: 'Kebiasaan kerja', inline: true, addLabel: 'Tambah poin', itemTitle: (x) => x.title,
            help: 'Idealnya tiga poin. Nomor dibuat otomatis.', empty: () => ({ title: '', text: '' }),
            fields: [
              { key: 'title', type: 'text', label: 'Judul', max: 40 },
              { key: 'text', type: 'textarea', label: 'Penjelasan', rows: 2, max: 180 },
            ],
          },
        ],
      },
      {
        id: 'faq', label: 'FAQ dan terkait', selector: '.pd-faq',
        fields: [
          {
            key: 'faqs', type: 'items', label: 'Pertanyaan tentang layanan ini', addLabel: 'Tambah pertanyaan', itemTitle: (x) => x.q || 'Pertanyaan baru',
            empty: () => ({ q: '', a: '' }),
            fields: [
              { key: 'q', type: 'text', label: 'Pertanyaan', max: 100, required: true },
              { key: 'a', type: 'richtext', simple: true, label: 'Jawaban' },
            ],
          },
          { key: 'related', type: 'multiselect', options: 'services-other', label: 'Layanan terkait', help: 'Tampil sebagai kartu di bawah halaman. Idealnya 3 layanan.' },
        ],
      },
    ],
  },

  /* ================= DAFTAR ARTIKEL ================= */
  articles: {
    type: 'collection', doc: 'articles', label: 'Daftar artikel', url: (x) => `artikel/${x.slug}/`,
    desc: 'Artikel panduan. Urutan di website mengikuti tanggal terbit (terbaru di atas). Artikel berstatus Draf tidak tampil.',
    itemLabel: 'artikel', titleKey: 'title', status: true, image: (x) => x.image, sort: (a, b) => String(b.date).localeCompare(String(a.date)),
    sub: (x) => [x.category, formatDate(x.date)].filter(Boolean).join(' · '),
    empty: () => ({
      slug: '', status: 'draft', date: new Date().toISOString().slice(0, 10), category: '', title: '', excerpt: '',
      image: { src: '', alt: '', pos: '' }, service: '', sections: [{ id: '', title: '', body: '<p></p>' }],
    }),
    tabs: [
      {
        id: 'main', label: 'Informasi utama', selector: '.ad-head',
        fields: [
          { key: 'title', type: 'text', label: 'Judul artikel', help: 'Usahakan muat dalam 2 baris (sekitar 80 karakter).', max: 100, required: true },
          { key: 'slug', type: 'slug', from: 'title', label: 'Alamat halaman', help: 'Bagian akhir URL, misalnya artikel/checklist-kebersihan-area-klinik/.' },
          { key: 'status', type: 'status', label: 'Status' },
          { key: 'date', type: 'date', label: 'Tanggal terbit', help: 'Menentukan urutan. Artikel terbaru tampil paling besar di halaman Artikel dan di Beranda.' },
          { key: 'category', type: 'text', suggest: 'categories', label: 'Kategori', help: 'Pilih kategori yang sudah ada atau tulis yang baru. Kategori menjadi tab filter di halaman Artikel.', max: 30 },
          { key: 'excerpt', type: 'textarea', label: 'Ringkasan', help: 'Tampil di kartu artikel (maksimal 2 baris) dan sebagai deskripsi di Google.', rows: 2, max: 170 },
          { key: 'image', type: 'image', label: 'Foto sampul', help: 'Foto lanskap. Dipakai di kartu dan di atas isi artikel.' },
          { key: 'service', type: 'select', options: 'services-optional', label: 'Layanan terkait', help: 'Ditampilkan sebagai kotak ajakan di akhir artikel.' },
        ],
      },
      {
        id: 'body', label: 'Isi artikel', selector: '.ad-body',
        fields: [
          {
            key: 'sections', type: 'items', label: 'Bagian artikel', inline: true, addLabel: 'Tambah bagian', itemTitle: (x) => x.title || 'Bagian baru',
            help: 'Setiap bagian punya subjudul dan otomatis masuk ke Daftar isi.',
            empty: () => ({ id: '', title: '', body: '<p></p>' }),
            fields: [
              { key: 'title', type: 'text', label: 'Subjudul', max: 80, required: true },
              { key: 'body', type: 'richtext', label: 'Isi bagian', help: 'Gunakan tombol di atas kotak untuk huruf tebal, daftar, tautan, atau kotak sorotan hijau.' },
            ],
          },
        ],
      },
    ],
  },
};

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
export function formatDate(iso) {
  const [y, m, d] = String(iso || '').split('-').map(Number);
  return y && m && d ? `${d} ${BULAN[m - 1]} ${y}` : '';
}
