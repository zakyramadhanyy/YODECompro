// Artikel. Urutan = urutan tampil (terbaru di atas). Tiga artikel pertama di Beranda ditautkan ke sini.
// CATATAN INTERNAL: tanggal terbit (date) masih contoh untuk tata letak. Ganti dengan tanggal terbit asli saat artikel dipublikasikan. Penulis: Tim YODE.
export const articles = [
  {
    slug: 'checklist-kebersihan-area-klinik',
    date: '2026-11-27',
    cat: 'Fasilitas kesehatan',
    title: 'Checklist kebersihan area klinik yang perlu dicek setiap pergantian shift',
    excerpt: 'Titik sentuh, urutan pembersihan dari area bersih ke area kotor, dan cara mencatatnya agar mudah diaudit.',
    img: { id: '1585421514284-efb74c2b69ba', alt: 'Tangan bersarung tangan biru menyemprot dan mengelap permukaan meja putih', pos: '50% 50%' },
    product: 'tenaga-kebersihan-fasilitas-kesehatan',
    sections: [
      { id: 'mengapa-shift', h: 'Mengapa pergantian shift jadi titik penting', html: `
<p>Klinik jarang benar-benar kosong. Pasien datang bergantian, ruang periksa dipakai berulang kali, dan toilet dipakai lebih sering dari ruangan lain. Pergantian shift adalah satu-satunya jeda alami untuk memastikan semua area kembali ke kondisi standar sebelum beban kerja berikutnya dimulai.</p>
<p>Tanpa daftar periksa, petugas cenderung membersihkan yang terlihat kotor saja. Padahal risiko terbesar justru ada di permukaan yang tampak bersih tetapi disentuh puluhan orang.</p>` },
      { id: 'titik-sentuh', h: 'Titik sentuh yang wajib dicek', html: `
<p>Mulailah dari permukaan yang paling sering disentuh pasien dan staf:</p>
<ul>
<li>Gagang pintu, plat dorong pintu, dan tombol lift</li>
<li>Meja pendaftaran, pena, dan mesin antrean</li>
<li>Sandaran tangan kursi ruang tunggu</li>
<li>Keran, dispenser sabun, dan tombol flush toilet</li>
<li>Saklar lampu di ruang periksa dan toilet</li>
</ul>
<p>Daftar ini sebaiknya ditempel di troli petugas atau tersedia di ponsel, bukan hanya disimpan di kantor.</p>` },
      { id: 'urutan-kerja', h: 'Urutan kerja: dari area bersih ke area kotor', html: `
<p>Urutan sama pentingnya dengan isi daftar periksa. Kain yang sudah dipakai di toilet tidak boleh kembali ke ruang periksa. Urutan yang umum dipakai:</p>
<ol>
<li>Ruang periksa dan ruang tindakan</li>
<li>Ruang tunggu dan meja layanan</li>
<li>Koridor, lift, dan tangga</li>
<li>Toilet dan area kotor</li>
</ol>
<p>Di setiap ruangan, kerjakan dari atas ke bawah: permukaan tinggi lebih dulu, lantai paling akhir. Membedakan warna lap dan mop per area membantu petugas baru mengikuti aturan ini tanpa harus menghafal.</p>` },
      { id: 'toilet-ruang-tunggu', h: 'Ruang tunggu dan toilet pasien', html: `
<p>Dua area ini paling menentukan kesan pasien. Ruang tunggu perlu dicek beberapa kali dalam satu shift, terutama di jam praktik tersibuk. Toilet pasien sebaiknya punya jadwal cek tetap, misalnya setiap jam, ditambah pengecekan setelah ada laporan.</p>
<p>Pastikan perlengkapan seperti sabun, tisu, dan kantong sampah selalu terisi. Toilet yang bersih tetapi kehabisan sabun tetap dinilai kotor.</p>` },
      { id: 'mencatat', h: 'Mencatat agar mudah diaudit', html: `
<p>Catatan kebersihan menjawab dua pertanyaan: area mana yang sudah dikerjakan, dan kapan. Lembar paraf di balik pintu toilet sudah lebih baik daripada tidak ada catatan, tetapi sulit dirangkum dan mudah diisi belakangan.</p>
<p>Catatan digital per area memudahkan pengelola fasilitas melihat pola, misalnya toilet yang selalu terlambat dicek di jam makan siang, lalu menyesuaikan jadwal petugas.</p>
<div class="callout">Di PT YODE, jadwal dan penyelesaian tugas tiap area tercatat di Task Management System, sehingga pengelola klinik bisa memantau tanpa mengecek ruangan satu per satu.</div>` },
    ],
  },
  {
    slug: 'deep-cleaning-setelah-renovasi',
    date: '2026-11-20',
    cat: 'Pasca renovasi',
    title: 'Deep cleaning setelah renovasi: urutan kerja dari debu konstruksi sampai siap huni',
    excerpt: 'Kapan mulai membersihkan, tahapan dari kasar ke detail, dan apa saja yang dicek sebelum ruangan diserahterimakan.',
    img: { id: '1741105820048-c2ed6de67e47', alt: 'Ruangan setelah renovasi dengan sisa material dan debu di lantai', pos: '50% 60%' },
    product: 'deep-cleaning-pasca-renovasi',
    sections: [
      { id: 'kapan-mulai', h: 'Kapan mulai membersihkan', html: `
<p>Deep cleaning baru efektif setelah semua pekerjaan yang menghasilkan debu selesai: pengamplasan, pengecatan, pemasangan plafon, dan instalasi listrik. Jika masih ada satu tim kontraktor yang bekerja, debu baru akan menempel lagi di permukaan yang sudah dibersihkan.</p>
<p>Sepakati tanggal serah terima dari kontraktor lebih dulu, lalu jadwalkan pembersihan setelahnya.</p>` },
      { id: 'tahap-kasar', h: 'Tahap 1: angkat yang kasar', html: `
<p>Tahap pertama adalah membuat ruangan bisa dikerjakan dengan aman:</p>
<ul>
<li>Angkat sisa material ringan, potongan kabel, dan kemasan</li>
<li>Lepas plastik pelindung, selotip, dan stiker dari kaca serta perabot</li>
<li>Sapu dan sedot debu kasar di lantai</li>
</ul>
<p>Puing konstruksi dalam jumlah besar umumnya tanggung jawab kontraktor. Pastikan hal ini jelas sebelum pekerjaan dimulai.</p>` },
      { id: 'atas-ke-bawah', h: 'Tahap 2: dari atas ke bawah', html: `
<p>Debu konstruksi sangat halus dan terus turun. Karena itu pembersihan dimulai dari titik tertinggi: lampu, grille AC, bagian atas lemari, dan kusen pintu. Setelah itu dinding, saklar, stopkontak, jendela, dan kaca.</p>
<p>Gunakan lap mikrofiber yang sedikit lembap untuk debu halus. Lap kering cenderung hanya memindahkan debu ke udara, lalu debu itu turun lagi ke permukaan yang sudah bersih.</p>` },
      { id: 'lantai', h: 'Tahap 3: lantai sesuai materialnya', html: `
<p>Lantai selalu dikerjakan terakhir. Setiap material butuh cara yang berbeda: granit dan keramik tahan air dan sikat, kayu dan vinyl perlu air seminimal mungkin, sedangkan karpet perlu disedot berulang sebelum dicuci.</p>
<p>Sisa semen atau cat di lantai sebaiknya diangkat dengan alat yang sesuai, bukan digosok keras, agar permukaan tidak tergores.</p>` },
      { id: 'serah-terima', h: 'Pengecekan sebelum serah terima', html: `
<p>Sebelum ruangan dinyatakan siap, periksa bersama:</p>
<ul>
<li>Tidak ada debu saat permukaan diusap dengan kain putih</li>
<li>Kaca bebas noda cat dan sisa stiker</li>
<li>Grille AC dan lampu sudah bersih</li>
<li>Toilet dan pantry bisa langsung dipakai</li>
<li>Lantai bersih tanpa noda semen</li>
</ul>
<div class="callout">Pengecekan dengan daftar periksa yang sama oleh kedua pihak mencegah perbedaan pendapat soal kata "bersih" di akhir proyek.</div>` },
    ],
  },
  {
    slug: 'produk-pembersih-ramah-lingkungan-kantor',
    date: '2026-11-13',
    cat: 'Ruang kerja',
    title: 'Memilih produk pembersih ramah lingkungan untuk kantor',
    excerpt: 'Apa yang perlu dicek di label, kapan satu produk serbaguna sudah cukup, dan mengapa takaran sama pentingnya dengan jenis produk.',
    img: { id: '1627905646269-7f034dcc5738', alt: 'Membersihkan meja kerja gelap dengan semprotan dan kain', pos: '50% 50%' },
    product: 'tenaga-kebersihan-ruang-kerja-komersial',
    sections: [
      { id: 'bukan-label', h: 'Ramah lingkungan bukan hanya soal label', html: `
<p>Kata "alami" atau "hijau" di kemasan tidak selalu berarti lebih aman. Produk yang lebih ramah lingkungan biasanya bisa dikenali dari informasi yang jelas: bahan utama, cara pakai, takaran, dan peringatan keamanan.</p>
<p>Untuk kantor, pertanyaan pentingnya sederhana: apakah produk ini aman dipakai setiap hari di ruangan yang ditempati banyak orang, dengan ventilasi terbatas?</p>` },
      { id: 'cek-sebelum-beli', h: 'Yang perlu dicek sebelum membeli', html: `
<ul>
<li>Informasi bahan yang jelas di label atau lembar data produk</li>
<li>Petunjuk takaran dan pengenceran</li>
<li>Peringatan keamanan dan cara penyimpanan</li>
<li>Aroma yang tidak menyengat, karena kantor jarang punya jendela terbuka</li>
<li>Pilihan kemasan isi ulang untuk mengurangi sampah botol</li>
</ul>` },
      { id: 'serbaguna', h: 'Satu produk untuk banyak permukaan', html: `
<p>Sebagian besar permukaan kantor seperti meja, partisi, dan pegangan pintu cukup dibersihkan dengan pembersih serbaguna yang lembut. Produk khusus tetap dibutuhkan untuk kaca, toilet, dan lantai tertentu.</p>
<p>Mengurangi jumlah jenis produk membuat petugas lebih jarang salah pakai, gudang lebih rapi, dan pembelian lebih mudah dikendalikan.</p>` },
      { id: 'takaran', h: 'Takaran menentukan hasil', html: `
<p>Produk yang tepat pun bisa bermasalah jika takarannya keliru. Terlalu pekat meninggalkan lapisan lengket yang justru menarik debu. Terlalu encer membuat petugas menggosok lebih lama.</p>
<p>Botol semprot berlabel dengan takaran yang sudah ditentukan, atau dispenser pengencer, membantu hasil tetap sama siapa pun petugasnya.</p>` },
      { id: 'penghuni', h: 'Melibatkan penghuni kantor', html: `
<p>Sampaikan kepada karyawan produk apa yang dipakai dan mengapa. Karyawan dengan alergi atau sensitivitas tertentu bisa memberi masukan lebih awal, sebelum muncul keluhan.</p>
<div class="callout">Petugas PT YODE memakai produk pembersih yang lebih aman bagi penghuni ruangan dan lingkungan, dengan takaran yang ditentukan untuk setiap jenis permukaan.</div>` },
    ],
  },
  {
    slug: 'zona-kebersihan-ruang-produksi',
    date: '2026-11-06',
    cat: 'Produksi pangan',
    title: 'Membagi zona kebersihan di ruang produksi makanan dan minuman',
    excerpt: 'Cara sederhana memetakan area berisiko, memisahkan alat per zona, dan mengatur alur kerja petugas kebersihan.',
    img: { id: '1663841365335-8acab127bf68', alt: 'Pekerja berseragam putih dan penutup kepala di ruang produksi dengan bejana baja tahan karat', pos: '50% 50%' },
    product: 'tenaga-kebersihan-ruang-produksi-makanan-minuman',
    sections: [
      { id: 'mengapa-zona', h: 'Mengapa zona diperlukan', html: `
<p>Di ruang produksi, kotoran bisa berpindah lewat tiga jalur: orang, alat, dan air. Petugas yang membersihkan saluran pembuangan lalu masuk ke area pengemasan dengan alat yang sama bisa memindahkan kotoran tanpa disadari.</p>
<p>Pembagian zona membuat aturan ini mudah diikuti: setiap area punya tingkat risiko, alat, dan urutan kerjanya sendiri.</p>` },
      { id: 'memetakan', h: 'Memetakan zona', html: `
<p>Pemetaan tidak harus rumit. Mulailah dari denah fasilitas dan tandai empat jenis area:</p>
<ul>
<li><strong>Zona kontak pangan:</strong> permukaan yang bersentuhan langsung dengan bahan atau produk</li>
<li><strong>Zona produksi:</strong> lantai, dinding, dan saluran di sekitar jalur produksi</li>
<li><strong>Zona pendukung:</strong> gudang bahan, area penerimaan, dan ruang ganti</li>
<li><strong>Area umum:</strong> kantor, toilet, dan area istirahat</li>
</ul>` },
      { id: 'alat-per-zona', h: 'Alat dibedakan per zona', html: `
<p>Cara paling praktis adalah kode warna: satu warna untuk setiap zona, berlaku untuk sikat, lap, mop, dan ember. Alat disimpan di zonanya masing-masing dan tidak berpindah.</p>
<p>Kode warna juga memudahkan pengawasan. Sikat berwarna area umum yang ditemukan di zona produksi langsung terlihat sebagai pelanggaran.</p>` },
      { id: 'alur-kerja', h: 'Alur kerja petugas', html: `
<p>Petugas bergerak dari zona berisiko paling rendah ke zona dengan kotoran terberat, bukan sebaliknya. Jika harus berpindah dari zona kotor ke zona bersih, petugas mengganti APD dan mencuci tangan di titik yang ditentukan.</p>
<p>Jadwal pembersihan disusun mengikuti jadwal produksi. Pembersihan berat dilakukan saat jalur berhenti, bukan saat bahan sedang diolah.</p>` },
      { id: 'tinjau-ulang', h: 'Kapan zona perlu ditinjau ulang', html: `
<p>Tinjau ulang peta zona setiap kali tata letak berubah, ada lini produk baru, atau hasil audit menunjukkan temuan berulang di area yang sama.</p>
<div class="callout">Petugas PT YODE mengikuti pembagian zona, alur masuk, dan aturan APD yang berlaku di fasilitas Anda, dan setiap tugas tercatat di Task Management System.</div>` },
    ],
  },
  {
    slug: 'titik-sentuh-gym-studio-pilates',
    date: '2026-10-30',
    cat: 'Fasilitas umum',
    title: 'Titik sentuh di gym dan studio pilates yang paling sering terlewat',
    excerpt: 'Pegangan alat, matras, dan keran shower. Daftar area yang sering luput dan cara menjadwalkannya di jam ramai.',
    img: { id: '1593079831268-3381b0db4a77', alt: 'Area latihan gym dengan deretan treadmill di bawah lampu redup', pos: '50% 50%' },
    product: 'tenaga-kebersihan-fasilitas-umum',
    sections: [
      { id: 'disentuh-member', h: 'Yang paling sering disentuh member', html: `
<p>Member menilai kebersihan gym dari hal kecil: pegangan treadmill yang lengket, matras yang berbau, atau keran shower yang berkerak. Area ini disentuh puluhan orang setiap hari, tetapi sering hanya dibersihkan saat gym tutup.</p>` },
      { id: 'sering-terlewat', h: 'Area yang sering terlewat', html: `
<ul>
<li>Pegangan dan layar sentuh treadmill serta sepeda statis</li>
<li>Pegangan dumbbell dan pengatur beban mesin</li>
<li>Matras, reformer, dan aksesori pilates</li>
<li>Gagang loker dan kunci loker</li>
<li>Keran, tombol shower, dan pengering tangan</li>
<li>Botol semprot yang disediakan untuk member</li>
</ul>` },
      { id: 'jam-ramai', h: 'Menjadwalkan pembersihan di jam ramai', html: `
<p>Jam ramai justru saat titik sentuh paling cepat kotor. Jadwal putaran, misalnya setiap 30 sampai 60 menit, membuat petugas mengecek area dengan lalu lintas tertinggi secara berkala tanpa mengganggu member yang sedang berlatih.</p>
<p>Untuk studio pilates dengan jadwal kelas, waktu terbaik adalah jeda antarkelas. Alat dan matras dibersihkan sebelum peserta berikutnya masuk.</p>` },
      { id: 'peran-member', h: 'Peran member', html: `
<p>Menyediakan tisu atau semprotan untuk member membantu, tetapi tidak menggantikan petugas. Pastikan perlengkapan itu selalu terisi dan mudah dijangkau, dan tetap masukkan alat ke daftar periksa petugas.</p>
<div class="callout">Petugas PT YODE bekerja dengan jadwal putaran, sehingga titik yang paling sering disentuh dibersihkan berulang kali sepanjang jam operasional.</div>` },
    ],
  },
  {
    slug: 'pertanyaan-sebelum-memilih-jasa-kebersihan',
    date: '2026-10-23',
    cat: 'Panduan',
    title: 'Lima pertanyaan sebelum memilih penyedia jasa kebersihan untuk bisnis',
    excerpt: 'Dari pelatihan petugas sampai cara pelaporan, pertanyaan yang membantu membandingkan penawaran secara adil.',
    img: { id: '1740657254989-42fe9c3b8cce', alt: 'Tangan bersarung tangan kuning dan biru membersihkan permukaan lantai yang basah', pos: '50% 50%' },
    product: null,
    sections: [
      { id: 'pelatihan', h: '1. Bagaimana petugas dilatih?', html: `
<p>Tanyakan apakah ada pelatihan khusus untuk jenis fasilitas Anda. Membersihkan klinik berbeda dengan membersihkan kantor atau dapur produksi. Penyedia yang baik bisa menjelaskan prosedurnya, bukan hanya menyebut bahwa petugasnya berpengalaman.</p>` },
      { id: 'pemantauan', h: '2. Bagaimana pekerjaan dipantau?', html: `
<p>Tanpa catatan, kualitas kebersihan sulit dibuktikan. Tanyakan bagaimana Anda bisa mengetahui area mana yang sudah dikerjakan, kapan, dan oleh siapa. Laporan yang bisa dilihat setiap hari lebih berguna daripada laporan bulanan.</p>` },
      { id: 'produk', h: '3. Produk apa yang dipakai?', html: `
<p>Minta daftar produk yang akan dipakai dan alasannya. Untuk ruangan yang ditempati banyak orang, produk yang lebih aman bagi penghuni dan lingkungan sebaiknya menjadi pilihan utama.</p>` },
      { id: 'berhalangan', h: '4. Apa yang terjadi jika petugas berhalangan?', html: `
<p>Ini pertanyaan yang sering terlupa sampai benar-benar terjadi. Pastikan ada mekanisme pengganti yang jelas dan berapa lama waktu yang dibutuhkan, sehingga fasilitas Anda tidak dibiarkan tanpa petugas.</p>` },
      { id: 'penawaran', h: '5. Apa saja yang termasuk dalam penawaran?', html: `
<p>Penawaran yang baik menjelaskan ruang lingkup per area, jadwal, jumlah petugas, serta siapa yang menyediakan peralatan dan bahan. Dua penawaran dengan harga berbeda sering kali memang berbeda isinya.</p>
<div class="callout">Ingin membandingkan? Ceritakan jenis fasilitas, luas area, dan jadwal yang Anda butuhkan. Tim PT YODE akan menyusun rencana kerja dan penawaran tertulis.</div>` },
    ],
  },
];

// Waktu baca dihitung dari jumlah kata (sekitar 200 kata per menit), jadi angkanya selalu benar.
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${BULAN[m - 1]} ${y}`;
}
export const dateTag = (a) => `<time datetime="${a.date}">${formatDate(a.date)}</time>`;

export function readingMinutes(a) {
  const words = a.sections.map((s) => s.h + ' ' + s.html.replace(/<[^>]+>/g, ' ')).join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export const categories = [...new Set(articles.map((a) => a.cat))];
