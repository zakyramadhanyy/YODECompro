// Migrasi satu kali: memindahkan konten yang dulu tertulis di template (src/) ke file JSON di content/.
// Jalankan sekali dengan `node cms/migrate.mjs` dari folder proyek. Setelah itu semua konten dikelola lewat CMS.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { company, sectors, types } from '../src/data/site.mjs';
import { products } from '../src/data/products.mjs';
import { articles } from '../src/data/articles.mjs';
import { faqGroups } from '../src/pages/faq.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'content');
mkdirSync(out, { recursive: true });
const save = (name, data) => writeFileSync(join(out, `${name}.json`), JSON.stringify(data, null, 2) + '\n');
const im = (o) => (o ? { src: o.id, alt: o.alt || '', pos: o.pos || '' } : null);
const unescape = (s) => s.replace(/&amp;/g, '&');

/* ---------- Info umum ---------- */
save('site', {
  company: {
    legal: company.legal,
    short: company.short,
    tagline: company.tagline,
    phone: company.phone,
    whatsapp: company.whatsapp,
    email: company.email,
    address: company.address,
    city: company.city,
    hours: company.hours,
    mapQuery: company.mapQuery,
  },
  footer: {
    description: 'PT Yasa Optima Daya Ecoclean (YODE) menyediakan tenaga kebersihan dan layanan deep cleaning untuk bisnis, fasilitas kesehatan, dan fasilitas umum.',
  },
});

/* ---------- Sektor (dipakai Beranda, Tentang Kami, formulir Kontak) ---------- */
const home = {
  education: { title: 'Ruang belajar siap dipakai setiap pagi', text: 'Ruang kelas, koridor, toilet, dan area bersama dibersihkan di luar jam belajar, sehingga kegiatan siswa dan staf tidak terganggu.', services: ['tenaga-kebersihan-fasilitas-umum', 'deep-cleaning-fasilitas-umum', 'deep-cleaning-pasca-renovasi'], cta: 'Diskusikan kebutuhan sekolah Anda', wa: 'Halo YODE, saya ingin mendiskusikan kebutuhan kebersihan untuk sekolah kami.' },
  medical: { title: 'Area pasien dengan prosedur yang ketat', text: 'Ruang tunggu, ruang periksa, koridor, dan toilet di fasilitas kesehatan dikerjakan dengan prosedur dan alat pelindung yang sesuai standar area medis.', services: ['tenaga-kebersihan-fasilitas-kesehatan', 'deep-cleaning-pasca-renovasi'], cta: 'Diskusikan kebutuhan fasilitas kesehatan Anda', wa: 'Halo YODE, saya ingin mendiskusikan kebutuhan kebersihan untuk fasilitas kesehatan kami.' },
  hospitality: { title: 'Dari lobi tamu sampai dapur produksi', text: 'Area publik hotel dan restoran tetap rapi sepanjang hari, sementara ruang pengolahan makanan dan minuman dibersihkan sesuai kebutuhan higienitas produksi.', services: ['tenaga-kebersihan-ruang-produksi-makanan-minuman', 'deep-cleaning-ruang-produksi-makanan-minuman', 'deep-cleaning-fasilitas-umum'], cta: 'Diskusikan kebutuhan hotel atau restoran Anda', wa: 'Halo YODE, saya ingin mendiskusikan kebutuhan kebersihan untuk hotel atau restoran kami.' },
  fitness: { title: 'Alat dan ruang ganti yang tetap nyaman di jam ramai', text: 'Lantai latihan, alat, ruang ganti, dan shower di gym, studio pilates, dan fasilitas sejenis. Titik yang paling sering disentuh member mendapat perhatian lebih.', services: ['tenaga-kebersihan-fasilitas-umum', 'deep-cleaning-fasilitas-umum'], cta: 'Diskusikan kebutuhan studio Anda', wa: 'Halo YODE, saya ingin mendiskusikan kebutuhan kebersihan untuk studio kami.' },
  theater: { title: 'Siap sebelum pintu dibuka kembali', text: 'Kursi penonton, lobi, dan toilet dibersihkan di antara jadwal pertunjukan, menyesuaikan waktu jeda yang sering kali singkat.', services: ['tenaga-kebersihan-fasilitas-umum', 'deep-cleaning-fasilitas-umum'], cta: 'Diskusikan kebutuhan gedung Anda', wa: 'Halo YODE, saya ingin mendiskusikan kebutuhan kebersihan untuk gedung pertunjukan kami.' },
  office: { title: 'Ruang kerja rapi sebelum jam kantor dimulai', text: 'Meja kerja, pantry, ruang rapat, dan toilet dirawat setiap hari. Saat kantor selesai direnovasi, tim kami membersihkan debu konstruksi sampai ruang siap ditempati.', services: ['tenaga-kebersihan-ruang-kerja-komersial', 'deep-cleaning-pasca-renovasi'], cta: 'Diskusikan kebutuhan kantor Anda', wa: 'Halo YODE, saya ingin mendiskusikan kebutuhan kebersihan untuk kantor kami.' },
};
save('sectors', {
  items: sectors.map((s) => ({
    key: s.key,
    name: s.name,
    sub: s.sub,
    image: { src: s.img, alt: s.alt, pos: '' },
    homeTitle: home[s.key].title,
    homeText: home[s.key].text,
    services: home[s.key].services,
    ctaLabel: home[s.key].cta,
    waMessage: home[s.key].wa,
  })),
});

/* ---------- Beranda ---------- */
save('home', {
  seo: {
    title: 'PT Yasa Optima Daya Ecoclean (YODE) | Jasa Kebersihan Profesional untuk Bisnis',
    description: 'PT Yasa Optima Daya Ecoclean (YODE) menyediakan tenaga kebersihan harian dan deep cleaning untuk fasilitas kesehatan, ruang kerja, ruang produksi makanan dan minuman, serta fasilitas umum.',
  },
  hero: {
    title: 'Kebersihan Modern dengan Tenaga Ahli Bersertifikat',
    lead: 'Tenaga kebersihan harian dan deep cleaning untuk fasilitas kesehatan, ruang kerja komersial, area produksi F&B, dan fasilitas umum.',
    image: { src: '1603712725038-e9334ae8f39f', alt: '', pos: '60% 50%' },
    buttonLabel: 'Minta penawaran',
    buttonLink: 'contact/',
    linkLabel: 'Lihat sektor yang kami layani',
    card: {
      show: true,
      title: 'Setiap tugas tercatat di Task Management System kami',
      image: { src: '1627905646269-7f034dcc5738', alt: '', pos: '' },
      link: 'layanan/#task-management',
    },
  },
  stats: [
    { value: 10, suffix: '+', label: 'Tahun pengalaman' },
    { value: 500, suffix: '+', label: 'Klien bisnis' },
    { value: 100, suffix: '+', label: 'Staf kebersihan' },
    { value: 800, suffix: '+', label: 'Ruang ditangani' },
  ],
  workplaces: {
    title: 'Enam jenis tempat kerja, standar kebersihan yang sama tinggi',
    servicesLabel: 'Layanan yang relevan',
  },
  advantages: {
    title: 'Hasil yang konsisten datang dari cara kerja yang tercatat',
    image: { src: '1437326300822-01d8f13c024f', alt: 'Petugas kebersihan mengepel lantai koridor putih yang luas', pos: '' },
    featured: {
      title: 'Task Management System PT YODE',
      text: 'Sistem kerja internal kami untuk menjadwalkan, memantau, dan melaporkan pekerjaan kebersihan di setiap lokasi. Anda tahu area mana yang sudah dikerjakan, kapan, dan oleh siapa.',
    },
    items: [
      { title: 'Ahli bersertifikat', text: 'Tenaga kebersihan kami terlatih dan bersertifikat, dibekali prosedur kerja untuk tiap jenis fasilitas.' },
      { title: 'Produk ramah lingkungan', text: 'Produk pembersih yang lebih aman bagi penghuni ruangan dan lingkungan, tanpa mengorbankan hasil.' },
      { title: 'Perhatian terhadap detail', text: 'Sudut, sela, dan titik yang sering disentuh masuk daftar periksa, bukan dikerjakan kalau sempat.' },
    ],
  },
  testimonials: {
    title: 'Kata mereka yang mempercayakan fasilitasnya kepada kami',
    lead: 'Pengelola klinik, kantor, dan studio kebugaran berbagi pengalaman bekerja bersama tim YODE.',
    items: [
      { quote: 'Jadwal pembersihan di area klinik selalu tepat waktu, dan laporan hariannya membuat kami tidak perlu mengecek ruangan satu per satu.', name: 'Andini P.', role: 'Facility Manager, Klinik Pratama', status: 'published' },
      { quote: 'Pantry dan ruang rapat selalu siap sebelum jam kerja. Tim YODE juga cepat menyesuaikan saat kantor kami pindah lantai.', name: 'Bayu R.', role: 'General Affairs, Perusahaan Logistik', status: 'published' },
      { quote: 'Area alat dan ruang ganti tetap bersih di jam ramai. Keluhan member soal kebersihan jauh berkurang.', name: 'Citra M.', role: 'Pemilik, Studio Pilates', status: 'published' },
    ],
  },
  articles: {
    title: 'Panduan praktis merawat fasilitas',
    lead: 'Catatan dari lapangan tentang standar kebersihan, pemilihan produk, dan perawatan ruang.',
    buttonLabel: 'Lihat semua artikel',
  },
  cta: {
    title: 'Ada kebutuhan kebersihan di fasilitas Anda?',
    lead: 'Chat tim YODE. Ceritakan jenis tempat, luas area, dan jadwalnya, kami bantu susun rencana kerjanya.',
    buttonLabel: 'Chat YODE di WhatsApp',
    waMessage: 'Halo YODE, saya ingin berkonsultasi tentang kebutuhan kebersihan di fasilitas kami.',
  },
});

/* ---------- Tentang Kami ---------- */
save('about', {
  seo: {
    title: 'Tentang Kami | PT Yasa Optima Daya Ecoclean (YODE)',
    description: 'Mengenal PT Yasa Optima Daya Ecoclean (YODE): penyedia tenaga kebersihan dan deep cleaning untuk bisnis, fasilitas kesehatan, dan fasilitas umum.',
  },
  hero: {
    title: 'Tim kebersihan yang bekerja dengan sistem',
    lead: 'Tenaga kebersihan dan deep cleaning untuk bisnis, fasilitas kesehatan, dan fasilitas umum.',
    buttonLabel: 'Lihat layanan',
    buttonLink: 'layanan/',
    linkLabel: 'Hubungi kami',
    linkTarget: 'contact/',
    image: { src: '1437326300822-01d8f13c024f', alt: 'Petugas kebersihan mengepel lantai aula publik yang luas dan terang', pos: '50% 60%' },
  },
  profile: {
    title: 'Mitra kebersihan untuk tempat kerja',
    text: 'Tenaga kebersihan harian dan deep cleaning untuk klinik, kantor, dapur produksi, gym, sekolah, dan gedung pertunjukan. Setiap pekerjaan tercatat di sistem kami.',
    facts: [
      { label: 'Nama resmi', value: company.legal },
      { label: 'Nama singkat', value: 'YODE' },
      { label: 'Bidang layanan', value: 'Tenaga kebersihan dan general / deep cleaning' },
      { label: 'Pengalaman', value: '10+ tahun' },
      { label: 'Berdiri', value: '2016' },
      { label: 'Kantor', value: company.city },
      { label: 'Sektor', value: 'Enam jenis tempat kerja' },
    ],
  },
  name: {
    title: 'Arti nama YODE',
    lead: 'Empat huruf YODE adalah janji kami kepada setiap klien.',
    letters: [
      { letter: 'Y', word: 'Your', text: 'Rencana kerja disusun untuk fasilitas Anda, bukan paket yang sama untuk semua tempat.' },
      { letter: 'O', word: 'Optimal', text: 'Hasil diukur dengan daftar periksa yang disepakati sejak awal, bukan perkiraan.' },
      { letter: 'D', word: 'Daily', text: 'Kualitas yang sama setiap hari, tidak hanya saat ada inspeksi.' },
      { letter: 'E', word: 'Ecoclean', text: 'Produk pembersih yang lebih aman bagi penghuni ruangan dan lingkungan.' },
    ],
  },
  visionMission: {
    title: 'Visi dan misi',
    vision: 'Menjadi mitra kebersihan yang dipercaya pengelola fasilitas di Indonesia, dengan hasil kerja yang konsisten dan dapat dipantau setiap hari.',
    missions: [
      'Menempatkan petugas terlatih dengan prosedur yang disusun untuk setiap jenis fasilitas.',
      'Mencatat setiap pekerjaan di Task Management System agar klien bisa memantau hasilnya.',
      'Memakai produk pembersih yang lebih aman bagi penghuni ruangan dan lingkungan.',
      'Menjaga komunikasi yang jelas dengan klien, dari rencana kerja sampai evaluasi.',
    ],
  },
  process: {
    title: 'Dari konsultasi pertama sampai laporan harian',
    lead: 'Lima langkah yang sama untuk setiap klien, dari klinik kecil sampai fasilitas produksi.',
    steps: [
      { title: 'Konsultasi kebutuhan', text: 'Kami mempelajari jenis fasilitas, luas area, jam operasional, dan standar yang Anda butuhkan.' },
      { title: 'Peninjauan lokasi', text: 'Tim meninjau lokasi untuk memetakan area, titik kritis, dan kebutuhan peralatan.' },
      { title: 'Rencana kerja dan penawaran', text: 'Anda menerima jadwal, jumlah petugas, ruang lingkup, dan penawaran tertulis.' },
      { title: 'Penempatan tim', text: 'Petugas terlatih mulai bekerja dengan prosedur yang disusun khusus untuk fasilitas Anda.' },
      { title: 'Pemantauan dan laporan', text: 'Setiap tugas tercatat di Task Management System PT YODE dan bisa Anda pantau.' },
    ],
  },
  sectors: {
    title: 'Enam jenis tempat kerja yang kami layani',
    lead: 'Pilih sektor untuk melihat layanan yang paling relevan dengan fasilitas Anda.',
    linkLabel: 'Lihat layanan',
  },
  legal: {
    title: 'Legalitas dan sertifikasi',
    lead: 'Data badan usaha dan sertifikasi PT YODE untuk kebutuhan administrasi dan pengadaan.',
    certifications: [
      { name: 'ISO 9001', description: 'Sistem manajemen mutu' },
      { name: 'ISO 45001', description: 'Sistem manajemen keselamatan dan kesehatan kerja (K3)' },
    ],
    facts: [
      { label: 'Nama badan usaha', value: company.legal },
      { label: 'Bentuk badan usaha', value: 'Perseroan Terbatas (PT)' },
      { label: 'Nomor Induk Berusaha (NIB)', value: '9120 1034 5678 2' },
      { label: 'NPWP perusahaan', value: '0123 4567 8901 2000' },
      { label: 'Akta pendirian', value: 'No. 12, tanggal 14 Maret 2016' },
      { label: 'Pengesahan Kemenkumham', value: 'AHU-0012345.AH.01.01.Tahun 2016' },
      { label: 'KBLI', value: '81210, aktivitas kebersihan umum bangunan' },
      { label: 'Sertifikasi', value: 'ISO 9001 dan ISO 45001' },
      { label: 'Alamat terdaftar', value: company.address },
    ],
  },
  cta: {
    title: 'Ceritakan fasilitas Anda, kami susun rencana kerjanya',
    text: 'Ceritakan jenis tempat, luas area, dan jadwal yang Anda butuhkan. Kami susun rencana kerja dan penawaran tertulis.',
    buttonLabel: 'Minta penawaran tertulis',
  },
});

/* ---------- Halaman Layanan + teks tetap halaman detail layanan ---------- */
save('services-page', {
  seo: {
    title: 'Layanan Kebersihan dan Task Management | PT YODE',
    description: 'Layanan pembersihan PT YODE, didukung Task Management. Tujuh layanan kebersihan untuk fasilitas kesehatan, kantor, ruang produksi makanan dan minuman, serta fasilitas umum: penempatan petugas harian dan deep cleaning.',
  },
  hero: {
    title: 'Layanan kebersihan untuk fasilitas Anda',
    lead: 'Petugas terlatih di lokasi, pekerjaan yang tercatat, dan satu jalur komunikasi yang jelas.',
    buttonLabel: 'Minta penawaran',
    image: { src: '1665541533090-e4ab62abe04f', alt: '', pos: '50% 55%' },
  },
  catalog: {
    title: 'Layanan pembersihan',
    lead: 'Dua bentuk kerja sama: petugas yang ditempatkan rutin di lokasi Anda, atau pembersihan menyeluruh per proyek.',
  },
  types: {
    tenaga: { name: types.tenaga.name, short: types.tenaga.short, text: types.tenaga.text },
    deep: { name: types.deep.name, short: types.deep.short, text: types.deep.text },
  },
  tms: {
    title: 'Task Management',
    lead: 'Task Management System PT YODE menjadwalkan, memantau, dan mencatat setiap tugas kebersihan di lokasi Anda.',
    points: [
      'Jadwal tugas disusun per area dan per shift',
      'Anda bisa melihat area mana yang sudah dikerjakan, kapan, dan oleh siapa',
      'Permintaan tambahan dicatat sebagai tugas baru, lalu dipantau sampai selesai',
    ],
    image: { src: '1754548930574-6a995e5eb5a7', alt: 'Tangan mencentang daftar tugas di layar tablet dengan stylus', pos: '50% 45%' },
  },
  cta: {
    title: 'Belum yakin layanan mana yang cocok?',
    text: 'Ceritakan fasilitas Anda kepada tim kami. Kami bantu memilih bentuk layanan dan jadwal yang sesuai.',
    buttonLabel: 'Minta penawaran tertulis',
  },
  detail: {
    buttonLabel: 'Minta penawaran',
    monitoring: 'Task Management System',
    scopeTitle: 'Ruang lingkup pekerjaan',
    galleryTitle: 'Galeri pekerjaan',
    beforeAfterTitle: 'Sebelum dan sesudah',
    galleryNote: 'Foto ilustrasi, akan diganti dokumentasi pekerjaan tim YODE.',
    standardsTitle: 'Cara kami menjalankannya',
    standardsLead: 'Tiga kebiasaan kerja yang membuat hasil tetap sama dari hari ke hari.',
    faqTitle: 'Pertanyaan tentang layanan ini',
    relatedTitle: 'Layanan terkait',
    cta: {
      title: 'Butuh rencana kerja untuk fasilitas Anda?',
      text: 'Ceritakan jenis tempat, luas area, dan jadwal yang Anda butuhkan. Kami siapkan rencana kerja dan penawaran tertulis.',
      buttonLabel: 'Minta penawaran tertulis',
    },
  },
});

/* ---------- Daftar layanan ---------- */
save('services', {
  items: products.map((x) => ({
    slug: x.slug,
    status: 'published',
    type: x.type,
    title: x.title,
    name: x.name,
    sectors: x.sectors,
    image: im(x.img),
    heroImage: im(x.hero),
    summary: x.summary,
    lead: x.lead,
    schedule: x.schedule,
    intro: x.intro,
    scope: x.scope.map((s) => ({ title: s.title, items: s.items })),
    galleryType: x.pair ? 'beforeAfter' : 'gallery',
    gallery: (x.gallery || []).map((g) => ({ image: im(g), caption: g.cap })),
    beforeAfter: x.pair
      ? {
          before: { image: im(x.pair.before), caption: x.pair.before.cap, note: x.pair.before.note },
          after: { image: im(x.pair.after), caption: x.pair.after.cap, note: x.pair.after.note },
        }
      : null,
    standards: x.standards.map((s) => ({ title: s.title, text: s.text })),
    faqs: x.faqs.map((f) => ({ q: f.q, a: f.a })),
    related: x.related,
  })),
});

/* ---------- Artikel ---------- */
save('articles', {
  page: {
    seo: {
      title: 'Artikel: Panduan Merawat Fasilitas | PT YODE',
      description: 'Panduan praktis dari PT YODE tentang standar kebersihan, pemilihan produk, dan perawatan fasilitas kesehatan, kantor, ruang produksi, dan fasilitas umum.',
    },
    hero: {
      title: 'Panduan praktis merawat fasilitas',
      lead: 'Catatan dari lapangan tentang standar kebersihan, pemilihan produk, dan perawatan ruang.',
      image: { src: '1754548930515-ac7eb978280d', alt: '', pos: '62% 50%' },
    },
    cta: {
      title: 'Punya pertanyaan tentang fasilitas Anda?',
      text: 'Artikel memberi gambaran umum. Untuk kondisi fasilitas Anda, bicarakan langsung dengan tim kami.',
      buttonLabel: 'Minta penawaran tertulis',
    },
    detailCta: {
      title: 'Butuh rencana kebersihan untuk fasilitas Anda?',
      text: 'Ceritakan jenis tempat, luas area, dan jadwal yang Anda butuhkan. Kami susun rencana kerja dan penawaran tertulis.',
      buttonLabel: 'Minta penawaran tertulis',
    },
  },
  items: articles.map((a) => ({
    slug: a.slug,
    status: 'published',
    date: a.date,
    category: a.cat,
    title: a.title,
    excerpt: a.excerpt,
    image: im(a.img),
    service: a.product || '',
    sections: a.sections.map((s) => ({ id: s.id, title: s.h, body: s.html.trim() })),
  })),
});

/* ---------- FAQ ---------- */
save('faq', {
  seo: {
    title: 'FAQ: Pertanyaan yang Sering Diajukan | PT YODE',
    description: 'Jawaban atas pertanyaan umum tentang layanan kebersihan PT YODE: jenis layanan, penawaran dan biaya, petugas, produk, jadwal, dan pemantauan pekerjaan.',
  },
  hero: {
    title: 'FAQ: pertanyaan yang sering diajukan',
    lead: '{jumlah} jawaban singkat tentang layanan, penawaran, petugas, dan cara kami melaporkan pekerjaan.',
    image: { src: '1785381523158-86cbb796ef2b', alt: '', pos: '50% 50%' },
  },
  groups: faqGroups.map((g) => ({
    id: g.id,
    title: g.title,
    items: g.items.map((f) => ({ id: f.id, q: f.q, a: f.a, status: 'published' })),
  })),
  cta: {
    title: 'Pertanyaan Anda belum terjawab?',
    text: 'Tanyakan langsung kepada tim kami lewat halaman kontak, telepon, atau WhatsApp.',
    buttonLabel: 'Kirim pertanyaan',
  },
});

/* ---------- Kontak ---------- */
save('contact', {
  seo: {
    title: 'Kontak & Permintaan Penawaran | PT YODE',
    description: 'Hubungi PT Yasa Optima Daya Ecoclean (YODE) untuk konsultasi dan penawaran layanan kebersihan: telepon, WhatsApp, email, atau formulir permintaan penawaran.',
  },
  hero: {
    title: 'Hubungi tim YODE',
    lead: 'Isi formulir untuk penawaran tertulis, atau hubungi kami langsung pada jam kerja.',
    image: { src: '1759038086403-c607d67bb245', alt: '', pos: '50% 50%' },
  },
  intro: {
    title: 'Bicarakan kebutuhan fasilitas Anda',
    lead: 'Kami membalas pada hari kerja. Untuk pertanyaan singkat, telepon atau WhatsApp paling cepat.',
  },
  nextSteps: {
    title: 'Setelah Anda mengirim permintaan',
    steps: [
      'Tim kami menghubungi Anda pada hari kerja untuk memahami kebutuhan.',
      'Bila perlu, kami meninjau lokasi untuk memetakan area dan jadwal.',
      'Anda menerima rencana kerja dan penawaran tertulis.',
    ],
  },
  form: {
    title: 'Minta penawaran',
    note: 'Semua kolom wajib diisi kecuali yang bertanda opsional. Kami membalas pada hari kerja.',
    areaOptions: ['Di bawah 500 m²', '500 sampai 2.000 m²', '2.000 sampai 5.000 m²', 'Di atas 5.000 m²', 'Belum tahu'],
    messagePlaceholder: 'Contoh: klinik 2 lantai, butuh 3 petugas shift pagi mulai bulan depan',
    submitLabel: 'Kirim permintaan',
    privacyNote: 'Data Anda hanya dipakai untuk menghubungi Anda terkait permintaan ini.',
  },
  map: {
    title: 'Lokasi kantor',
    lead: 'Kunjungan ke kantor sebaiknya dijadwalkan lebih dulu lewat telepon atau WhatsApp.',
    cardTitle: 'Kantor PT YODE',
    buttonLabel: 'Petunjuk arah',
  },
  faq: {
    title: 'Sebelum menghubungi kami',
    lead: 'Tiga hal yang paling sering ditanyakan tentang penawaran.',
    questions: ['cara-penawaran', 'informasi', 'biaya'],
  },
});

console.log('Konten dipindahkan ke content/*.json');
void unescape;
