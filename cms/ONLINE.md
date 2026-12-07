# CMS online PT YODE (Vercel)

Admin website bisa dibuka dari internet di alamat sendiri, misalnya `https://yode-admin.vercel.app`, terpisah dari website.

## Cara kerjanya

- **Simpan perubahan**: draf disimpan di cabang `cms-draft` repo GitHub. Website belum berubah. Preview di admin langsung menampilkan draf.
- **Publikasikan**: CMS membangun ulang halaman website dari draf, lalu membuat satu commit di cabang `main`. Vercel menayangkan website baru sekitar 1 menit kemudian.
- **Foto unggahan**: disimpan di `assets/uploads/` cabang draf dan ikut tayang saat dipublikasikan. Foto besar dikecilkan otomatis sebelum diunggah.
- Admin dikunci dengan password. Sesi login berlaku 7 hari.

Tidak perlu lagi commit dan push manual setelah mengubah konten.

## Mode demo

Bila `ADMIN_PASSWORD`, `GITHUB_TOKEN`, dan `GITHUB_REPO` belum diisi (atau `CMS_DEMO=1`), admin berjalan sebagai demo: terbuka tanpa password, semua menu bisa dicoba, dan "Simpan perubahan" memperbarui preview. Tidak ada yang disimpan ke GitHub; publikasi dan unggah foto dimatikan. Isi ketiga variabel (centang Production) lalu Redeploy untuk menjadikannya CMS sungguhan.

## Pemasangan (sekali saja)

### 1. Buat token GitHub

1. Buka GitHub, lalu **Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token**.
2. **Token name**: `CMS YODE`. **Expiration**: pilih masa berlaku, misalnya 1 tahun (catat tanggalnya untuk diperpanjang).
3. **Repository access**: pilih **Only select repositories**, lalu pilih `YODECompro`.
4. **Permissions > Repository permissions > Contents**: pilih **Read and write**.
5. Tekan **Generate token**, lalu salin tokennya. Token hanya tampil sekali. Jangan bagikan atau tempel token ke chat.

### 2. Buat proyek Vercel untuk admin

1. Di dashboard Vercel: **Add New > Project**, lalu pilih repo `YODECompro` (repo yang sama dengan website).
2. **Project Name**: misalnya `yode-admin`. Nama ini menjadi alamat `yode-admin.vercel.app`.
3. **Root Directory**: tekan **Edit**, pilih folder `cms`.
4. **Framework Preset**: **Other**. Build command dan output dibiarkan bawaan (sudah diatur di `cms/vercel.json`).
5. Buka **Environment Variables** dan isi:

   | Nama | Isi |
   |---|---|
   | `ADMIN_PASSWORD` | Password untuk masuk ke admin. Gunakan minimal 12 karakter. |
   | `GITHUB_TOKEN` | Token dari langkah 1. |
   | `GITHUB_REPO` | `zakyramadhanyy/YODECompro` |
   | `SITE_URL` | Alamat website yang tayang, misalnya `https://yodecompro.vercel.app` |

6. Tekan **Deploy**. Setelah selesai, buka alamat proyek dan masuk dengan password admin.

Bila build gagal dengan pesan "Folder src/ tidak ditemukan", buka **Settings > Build and Deployment > Root Directory** dan aktifkan **Include files outside the root directory in the Build Step**, lalu deploy ulang.

## Perawatan

- **Ganti password**: ubah `ADMIN_PASSWORD` di Environment Variables, lalu **Redeploy**. Semua sesi login lama otomatis keluar.
- **Token kedaluwarsa**: admin menampilkan pesan "Token GitHub tidak valid". Buat token baru (langkah 1), ganti `GITHUB_TOKEN`, lalu **Redeploy**.
- **Developer mengubah kode atau konten langsung di `main`**: tidak masalah. Saat admin dibuka, draf disinkronkan; bagian yang tidak sedang diubah di CMS ikut versi terbaru dari `main`.
- **CMS lokal** (`node cms/server.mjs`) tetap bisa dipakai untuk pengembangan. Bila dipakai bersamaan dengan CMS online, publikasi dari CMS lokal tetap perlu commit dan push manual.
