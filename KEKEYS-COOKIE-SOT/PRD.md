# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Sistem Informasi Pengelolaan Pesanan Pre-Order Berbasis Web — Kekeys Cookie

**Status:** Baseline awal  
**Versi:** 1.0  
**Metode pengembangan:** Rapid Application Development (RAD)  
**Frontend:** React + Vite  
**Sumber kebenaran:** Dokumen ini, bersama `UI-GUIDELINE.md` dan `IMPLEMENTATION_PLAN.md`.

---

## 1. Ringkasan Produk

Kekeys Cookie adalah sistem informasi berbasis web untuk menampilkan katalog cookies dan mengelola pesanan berbasis Pre-Order (PO). Sistem memiliki dua area penggunaan:

1. **Pelanggan:** melihat informasi Kekeys Cookie, mengetahui periode PO, melihat katalog, dan mengirim pesanan secara online.
2. **Admin:** mengelola produk, stok, periode PO, pesanan, pembayaran, pengiriman, serta laporan pesanan.

Sistem berfokus pada alur PO. Fitur di luar daftar kebutuhan yang disepakati tidak termasuk dalam baseline ini.

## 2. Tujuan

- Menyediakan informasi pembukaan dan penutupan PO secara jelas.
- Memudahkan pelanggan memilih produk, ukuran, dan jumlah pesanan.
- Memusatkan pencatatan pesanan online dan pesanan tambahan dari WhatsApp.
- Membantu admin memantau stok, pembayaran, dan pengiriman.
- Menyediakan laporan pesanan berdasarkan periode PO.

## 3. Ruang Lingkup

### 3.1 Termasuk dalam ruang lingkup

#### A. Fitur Pelanggan

| ID | Fitur | Kebutuhan |
|---|---|---|
| C-01 | Beranda | Menampilkan informasi Kekeys Cookie dan informasi pembukaan/penutupan PO. |
| C-02 | Katalog Produk | Menampilkan daftar produk, foto, harga, dan ukuran produk. |
| C-03 | Pemesanan Produk | Pelanggan memilih produk, ukuran, jumlah, mengisi data diri, lalu mengirim pesanan secara online. |

#### B. Fitur Admin

| ID | Fitur | Kebutuhan |
|---|---|---|
| A-01 | Login Admin | Admin masuk menggunakan username dan password. |
| A-02 | Dashboard | Ringkasan jumlah pesanan, pesanan belum dibayar, dan pesanan belum dikirim. |
| A-03 | Pengelolaan Produk dan Stok | Tambah, ubah, hapus produk; kelola harga, ukuran, dan stok cookies. |
| A-04 | Pengelolaan Periode PO | Atur jadwal pembukaan dan penutupan PO. |
| A-05 | Pengelolaan Pesanan | Lihat, cari, ubah, dan tambahkan pesanan, termasuk pesanan tambahan dari WhatsApp. |
| A-06 | Pengelolaan Pembayaran | Catat pembayaran dan ubah status menjadi belum dibayar atau sudah dibayar. |
| A-07 | Pengelolaan Pengiriman | Catat informasi pengiriman dan ubah status belum dikirim atau sudah dikirim. |
| A-08 | Laporan Pesanan | Lihat, filter, dan cetak laporan pesanan berdasarkan periode PO. |

### 3.2 Di luar ruang lingkup

Hal-hal berikut tidak boleh ditambahkan sebagai fitur tanpa persetujuan perubahan scope:
- Registrasi/login pelanggan dan akun pelanggan.
- Payment gateway atau pembayaran otomatis.
- Integrasi API WhatsApp atau chatbot.
- Pelacakan kurir secara real-time.
- Program loyalitas, poin, voucher, dan referral.
- Multi-cabang, multi-tenant, atau multi-admin dengan hak akses kompleks.
- Aplikasi mobile native.
- Fitur akuntansi, pengadaan bahan baku, dan payroll.
- Integrasi marketplace atau layanan pihak ketiga yang tidak disebutkan.

## 4. Aktor dan Hak Akses

| Aktor | Hak akses |
|---|---|
| Pelanggan | Mengakses beranda, katalog, dan mengirim pesanan. |
| Admin | Login dan mengelola seluruh modul admin yang tercantum dalam scope. |

Area admin harus dilindungi autentikasi. Pengunjung yang belum login tidak boleh mengakses halaman pengelolaan.

## 5. Alur Bisnis Utama

### 5.1 Alur pelanggan

1. Pelanggan membuka beranda Kekeys Cookie.
2. Sistem menampilkan status dan jadwal periode PO.
3. Pelanggan membuka katalog produk.
4. Pelanggan memilih produk, ukuran, dan jumlah.
5. Pelanggan mengisi data diri yang diperlukan untuk pesanan.
6. Sistem memvalidasi input dan ketersediaan PO/stok sesuai aturan yang ditetapkan.
7. Pelanggan mengirim pesanan.
8. Sistem menyimpan pesanan dan menampilkan konfirmasi bahwa pesanan berhasil diterima.

### 5.2 Alur admin

1. Admin login.
2. Admin melihat ringkasan pada dashboard.
3. Admin mengelola produk, ukuran, harga, stok, dan periode PO.
4. Admin memeriksa pesanan online dan menambahkan pesanan yang diterima melalui WhatsApp.
5. Admin mencatat pembayaran dan memperbarui statusnya.
6. Admin mencatat informasi pengiriman dan memperbarui statusnya.
7. Admin membuka laporan, memilih periode PO, memfilter, lalu mencetak laporan.

## 6. Aturan Bisnis

1. Pemesanan online hanya dapat dikirim ketika periode PO berstatus terbuka.
2. Sistem harus menampilkan informasi periode PO secara mudah dipahami.
3. Harga dan ukuran yang dipilih harus tercatat pada detail pesanan agar perubahan produk di kemudian hari tidak mengubah riwayat transaksi.
4. Jumlah pesanan harus berupa bilangan bulat positif.
5. Pesanan tidak boleh diproses jika produk/ukuran tidak tersedia atau stok tidak mencukupi, sesuai kebijakan stok yang dikonfirmasi pada fase berikutnya.
6. Status pembayaran baseline: `Belum Dibayar` dan `Sudah Dibayar`.
7. Status pengiriman baseline: `Belum Dikirim` dan `Sudah Dikirim`.
8. Pesanan WhatsApp yang dimasukkan admin harus tersimpan pada sistem dan dapat masuk ke laporan.
9. Laporan harus dapat difilter berdasarkan periode PO.
10. Penghapusan produk tidak boleh merusak detail pesanan historis. Implementasi harus mempertimbangkan referensi produk pada transaksi.
11. Zona waktu aplikasi ditetapkan ke `Asia/Jakarta` kecuali pengguna menyetujui perubahan.
12. Perubahan status penting harus tersimpan secara konsisten dan langsung tercermin pada ringkasan dashboard/laporan.

## 7. Data yang Dikelola

Entitas konseptual minimum:
- **Admin:** identitas login dan kredensial yang disimpan secara aman.
- **Produk:** nama, foto, deskripsi singkat bila diperlukan, status ketersediaan.
- **Varian/Ukuran Produk:** label ukuran, harga, dan stok untuk setiap ukuran/varian.
- **Periode PO:** nama/periode, waktu buka, waktu tutup, status.
- **Pelanggan/Pemesan:** nama dan data kontak/alamat yang diperlukan untuk pemesanan.
- **Pesanan:** nomor pesanan, waktu, sumber pesanan (online/WhatsApp), periode PO, data pemesan, total, status pembayaran, status pengiriman.
- **Detail Pesanan:** produk, ukuran, kuantitas, harga saat transaksi, subtotal.
- **Pembayaran:** jumlah, tanggal pencatatan, dan catatan admin bila diperlukan.
- **Pengiriman:** informasi pengiriman yang dicatat admin.

Field final, tipe data, relasi, dan aturan validasi ditetapkan pada fase desain data sebelum implementasi backend.

## 8. Kebutuhan Fungsional dan Kriteria Penerimaan

### Pelanggan
- **C-01:** Beranda menampilkan identitas Kekeys Cookie serta status/jadwal PO yang dikelola admin.
  - Diterima jika informasi PO terbuka/tutup dan jadwal tampil dengan benar.
- **C-02:** Katalog menampilkan foto, nama, harga, dan ukuran produk yang tersedia.
  - Diterima jika produk yang dikelola admin tampil konsisten pada katalog.
- **C-03:** Form pemesanan menerima pilihan produk, ukuran, kuantitas, dan data diri.
  - Diterima jika input tervalidasi, pesanan tersimpan, total dihitung benar, dan pelanggan memperoleh konfirmasi.

### Admin
- **A-01:** Login memverifikasi username dan password.
  - Diterima jika kredensial salah ditolak dan halaman admin terlindungi.
- **A-02:** Dashboard menampilkan jumlah pesanan, belum dibayar, dan belum dikirim.
  - Diterima jika angka sesuai data pesanan.
- **A-03:** Admin dapat CRUD produk dan memperbarui harga, ukuran, serta stok.
  - Diterima jika perubahan tersimpan dan katalog mencerminkan perubahan.
- **A-04:** Admin dapat mengatur waktu buka dan tutup PO.
  - Diterima jika status PO mengikuti jadwal/aturan yang disepakati.
- **A-05:** Admin dapat mencari, melihat, mengubah, dan menambahkan pesanan WhatsApp.
  - Diterima jika pesanan online dan WhatsApp dapat dibedakan sumbernya serta tercatat pada laporan.
- **A-06:** Admin dapat mencatat pembayaran dan mengubah status pembayaran.
  - Diterima jika status dan catatan pembayaran tersimpan.
- **A-07:** Admin dapat mencatat informasi pengiriman dan mengubah status pengiriman.
  - Diterima jika informasi dan status pengiriman tersimpan.
- **A-08:** Admin dapat memfilter dan mencetak laporan per periode PO.
  - Diterima jika hasil filter sesuai periode dan hasil cetak terbaca.

## 9. Kebutuhan Non-Fungsional

- **Responsif:** antarmuka dapat digunakan pada desktop, tablet, dan ponsel.
- **Keamanan:** password admin di-hash; validasi dilakukan pada sisi klien dan server; endpoint admin memerlukan autentikasi.
- **Konsistensi:** total pesanan dihitung dari detail pesanan dan harga saat transaksi.
- **Usability:** label, status, pesan validasi, dan konfirmasi menggunakan Bahasa Indonesia yang jelas.
- **Maintainability:** komponen React dipisahkan berdasarkan fitur dan tanggung jawab.
- **Reliability:** kegagalan penyimpanan atau validasi ditampilkan sebagai pesan yang dapat dipahami.
- **Printability:** laporan memiliki layout cetak yang rapi dan tidak bergantung pada elemen navigasi.

## 10. Asumsi dan Keputusan yang Masih Perlu Konfirmasi

Hal-hal berikut sengaja tidak diputuskan sepihak dan harus dikonfirmasi sebelum fase implementasi terkait:
1. Data diri pelanggan yang wajib: nama, nomor WhatsApp, alamat, atau kombinasi tertentu.
2. Apakah satu pesanan dapat berisi beberapa produk/ukuran.
3. Apakah stok dikurangi saat pesanan dibuat atau setelah pembayaran dikonfirmasi.
4. Apakah PO dapat memiliki beberapa periode aktif/terjadwal.
5. Rincian informasi pengiriman yang wajib dicatat.
6. Format nomor pesanan.
7. Format laporan cetak dan apakah perlu ekspor PDF selain fungsi cetak browser.
8. Backend, database, hosting, dan penyedia penyimpanan belum ditentukan oleh brief frontend React + Vite ini.

## 11. Definition of Done

Sebuah fitur dianggap selesai apabila:
- Sesuai scope dan alur pada PRD.
- Mengikuti komponen dan visual pada UI-GUIDELINE.
- Memenuhi acceptance criteria.
- Memiliki validasi, loading, empty, success, dan error state yang relevan.
- Responsif dan dapat diuji.
- Tidak menambahkan fitur di luar persetujuan.
- Telah ditinjau dan disetujui pengguna pada checkpoint fase terkait.
