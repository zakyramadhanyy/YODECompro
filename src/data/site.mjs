// Data perusahaan dan navigasi: satu tempat untuk semua halaman.
// CATATAN INTERNAL: kontak dan alamat di bawah sama dengan Beranda yang sudah disetujui dan masih DUMMY.
// Ganti di sini, lalu jalankan `node src/build.mjs`; semua halaman ikut berubah.
export const company = {
  legal: 'PT Yasa Optima Daya Ecoclean',
  short: 'YODE',
  tagline: 'Your Optimal Daily Ecoclean',
  phone: '(021) 5550 1290',
  whatsapp: '+62 811 5550 1290',
  email: 'halo@yode.co.id',
  address: 'Jl. Melati Raya No. 18, Kebayoran Baru, Jakarta Selatan 12160',
  // CATATAN INTERNAL: titik peta di halaman Kontak. Alamat di atas DUMMY dan tidak ditemukan Google di Kebayoran Baru,
  // jadi peta sementara menunjuk area Kebayoran Baru. Setelah alamat asli tersedia, isi mapQuery dengan alamat lengkapnya.
  mapQuery: 'Kebayoran Baru, Jakarta Selatan',
  city: 'Jakarta Selatan',
  hours: 'Senin sampai Jumat, 08.00 sampai 17.00',
};

export const nav = [
  { key: 'about', href: 'about-us/', label: 'Tentang Kami' },
  { key: 'layanan', href: 'layanan/', label: 'Layanan' },
  { key: 'artikel', href: 'artikel/', label: 'Artikel' },
  { key: 'faq', href: 'faq/', label: 'FAQ' },
  { key: 'contact', href: 'contact/', label: 'Kontak' },
];

// Enam sektor dari sitemap Beranda. Nama sektor tetap dalam bahasa Inggris seperti di Beranda.
export const sectors = [
  { key: 'education', name: 'Education', sub: 'Sekolah dan kampus', img: '1757192420329-39acf20a12b8', alt: 'Ruang kelas kosong dengan deretan kursi dan cahaya sore dari jendela' },
  { key: 'medical', name: 'Medical', sub: 'Klinik dan fasilitas kesehatan', img: '1665541533090-e4ab62abe04f', alt: 'Koridor rumah sakit putih yang bersih dengan lampu langit-langit' },
  { key: 'hospitality', name: 'Hospitality', sub: 'Hotel, restoran, dapur produksi', img: '1759038086403-c607d67bb245', alt: 'Lobi hotel modern dengan dinding kayu melengkung dan area lounge' },
  { key: 'fitness', name: 'Fitness', sub: 'Gym, pilates, dan sejenisnya', img: '1540496905036-5937c10647cc', alt: 'Ruang gym terang dengan sepeda statis dan rak beban' },
  { key: 'theater', name: 'Theater', sub: 'Gedung pertunjukan dan bioskop', img: '1791334575530-678c9f4e2fba', alt: 'Deretan kursi penonton merah di auditorium modern bertingkat' },
  { key: 'office', name: 'Office', sub: 'Ruang kerja komersial', img: '1785381523158-86cbb796ef2b', alt: 'Ruang kantor terbuka dengan deretan meja dan kursi kerja' },
];
export const sectorName = Object.fromEntries(sectors.map((s) => [s.key, s.name]));

export const types = {
  tenaga: {
    name: 'Penempatan tenaga kebersihan',
    short: 'Tenaga kebersihan',
    text: 'Petugas bekerja rutin di lokasi Anda sesuai jadwal dan shift yang disepakati. Untuk kebersihan harian yang konsisten.',
  },
  deep: {
    name: 'General cleaning dan deep cleaning',
    short: 'General / deep cleaning',
    text: 'Pembersihan menyeluruh per proyek, sekali atau berkala. Untuk area setelah renovasi atau yang butuh pembersihan mendalam.',
  },
};
