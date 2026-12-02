# UI GUIDELINE
## Kekeys Cookie — Pre-Order Management System

**Versi:** 1.0  
**Arah visual:** Modern Futuristic SaaS, warm premium bakery  
**Brand palette:** Brown & Cream

---

## 1. Prinsip Desain

1. **Warm premium:** nuansa bakery yang hangat melalui warna cream, cocoa, dan caramel.
2. **Modern SaaS:** layout bersih, grid konsisten, kartu informatif, navigasi jelas, dan feedback interaksi yang tegas.
3. **Product-first:** foto cookies menjadi fokus pada katalog dan detail produk.
4. **Operational clarity:** dashboard admin mengutamakan status pesanan, pembayaran, dan pengiriman.
5. **Responsive:** pengalaman tetap nyaman pada layar desktop maupun mobile.
6. **Consistent:** satu sistem komponen untuk seluruh halaman; hindari variasi visual tanpa alasan.

## 2. Identitas Visual

### 2.1 Palet warna

| Token | Hex | Penggunaan |
|---|---|---|
| Cocoa 950 | `#2B1D18` | Teks utama gelap, sidebar |
| Cocoa 800 | `#4A3026` | Brand utama, tombol utama |
| Cocoa 700 | `#654333` | Hover/aksen gelap |
| Caramel 500 | `#B98252` | Aksen, ikon, highlight |
| Cream 50 | `#FFFCF7` | Latar utama |
| Cream 100 | `#F8F0E5` | Surface sekunder |
| Cream 200 | `#EDE0CF` | Border lembut |
| White | `#FFFFFF` | Kartu dan form |
| Success | `#287A55` | Status berhasil/sudah dibayar |
| Warning | `#B7791F` | Menunggu/perlu perhatian |
| Danger | `#B54738` | Error/penghapusan |
| Info | `#426B8A` | Informasi netral |

Gunakan warna status secara konsisten. Jangan menggunakan warna brand untuk menyamarkan status operasional.

### 2.2 Tipografi

- Gunakan font sans-serif modern yang mudah dibaca, misalnya **Inter** atau font sans-serif sistem.
- Heading: weight 600–700.
- Body: weight 400–500.
- Label/form helper: 12–14 px.
- Body desktop: 14–16 px.
- Hindari terlalu banyak ukuran font dan penggunaan huruf kapital penuh.

### 2.3 Bentuk dan elevasi

- Radius kartu: 16–20 px.
- Radius input/tombol: 10–12 px.
- Border: 1 px warna Cream 200.
- Shadow: lembut dan tipis; hindari glow berlebihan.
- Spacing berbasis kelipatan 4/8 px.
- Gunakan ikon bergaya outline yang konsisten.

## 3. Struktur Aplikasi

### 3.1 Area pelanggan

Navigasi utama:
- Logo Kekeys Cookie.
- Beranda.
- Katalog.
- Tombol/CTA “Pesan Sekarang”.

Footer:
- Identitas singkat Kekeys Cookie.
- Informasi PO.
- Informasi kontak yang disediakan pemilik.
- Tidak menampilkan tautan atau fitur yang belum disepakati.

### 3.2 Area admin

Layout desktop:
- Sidebar kiri dengan identitas Kekeys Cookie.
- Navigasi: Dashboard, Produk & Stok, Periode PO, Pesanan, Pembayaran, Pengiriman, Laporan.
- Topbar berisi judul halaman, konteks halaman, dan menu akun/logout.
- Area konten dengan lebar fleksibel dan spacing konsisten.

Layout mobile:
- Sidebar berubah menjadi drawer/menu ringkas.
- Tabel lebar menggunakan horizontal scroll atau berubah menjadi kartu.
- Tombol aksi utama tetap mudah dijangkau.

## 4. Spesifikasi Halaman Pelanggan

### 4.1 Beranda

Susunan:
1. Header/nav.
2. Hero: headline brand, deskripsi singkat, CTA menuju katalog.
3. Panel status PO: terbuka/tutup, jadwal buka/tutup, dan instruksi singkat.
4. Preview beberapa produk.
5. Footer.

Perilaku:
- Status PO harus berasal dari data periode PO.
- Jika PO tutup, CTA pemesanan dinonaktifkan atau diarahkan ke informasi periode berikutnya.
- Jangan membuat countdown palsu; tampilkan hanya jika tanggal/waktu tersedia.

### 4.2 Katalog Produk

Susunan:
- Judul dan deskripsi ringkas.
- Grid kartu produk.
- Setiap kartu: foto, nama, harga mulai/harga sesuai ukuran, pilihan ukuran yang jelas, dan tombol lihat/pesan.
- State: loading skeleton, katalog kosong, produk tidak tersedia, dan error.

Aturan:
- Foto menggunakan rasio konsisten (disarankan 4:3 atau 1:1).
- Foto harus memiliki fallback jika gagal dimuat.
- Harga menggunakan format Rupiah (`Rp`).
- Ukuran dan stok/ketersediaan tidak boleh ambigu.

### 4.3 Pemesanan Produk

Susunan:
- Ringkasan produk yang dipilih.
- Pemilih ukuran/varian.
- Kontrol kuantitas.
- Ringkasan subtotal/total.
- Form data diri.
- Tombol kirim pesanan.
- Pesan konfirmasi setelah berhasil.

Aturan:
- Tampilkan validasi dekat field terkait.
- Tombol submit memiliki loading state dan mencegah pengiriman ganda.
- Tampilkan ringkasan sebelum pesanan dikirim.
- Jika PO tutup atau stok tidak cukup, tampilkan alasan dan cegah submit.

## 5. Spesifikasi Halaman Admin

### 5.1 Login Admin

- Tampilan terpusat dengan logo/brand.
- Field username dan password.
- Tombol tampil/sembunyikan password.
- Error login tampil jelas tanpa membocorkan detail sensitif.
- Tidak menampilkan tautan registrasi admin.

### 5.2 Dashboard

Ringkasan utama berupa tiga KPI card:
- Total pesanan.
- Belum dibayar.
- Belum dikirim.

Tambahkan konteks periode PO aktif bila tersedia. Hindari grafik atau widget tambahan yang tidak diminta. Angka harus berasal dari data aktual.

### 5.3 Produk dan Stok

- Tabel/list produk dengan foto mini, nama, jumlah varian/ukuran, harga, dan status.
- Aksi tambah, edit, hapus.
- Form produk terstruktur dan mudah dipindai.
- Stok ditampilkan per ukuran/varian jika stok memang dikelola pada level tersebut.
- Hapus menggunakan dialog konfirmasi.

### 5.4 Periode PO

- Daftar periode PO dengan nama/periode, waktu buka, waktu tutup, dan status.
- Form tambah/edit periode.
- Validasi waktu tutup tidak lebih awal dari waktu buka.
- Status ditampilkan dengan badge yang konsisten.

### 5.5 Pesanan

- Tabel pesanan dengan nomor pesanan, nama pemesan, tanggal, periode PO, total, sumber, status pembayaran, dan status pengiriman.
- Pencarian berdasarkan nomor/nama sesuai data yang tersedia.
- Filter periode PO dan status bila relevan.
- Detail pesanan menampilkan item, ukuran, kuantitas, harga transaksi, dan data pemesan.
- Aksi tambah pesanan manual untuk pesanan WhatsApp.
- Sumber pesanan diberi label “Online” atau “WhatsApp”.

### 5.6 Pembayaran

- Daftar/detail pesanan yang memerlukan pencatatan pembayaran.
- Catat jumlah dan tanggal pembayaran.
- Status: Belum Dibayar / Sudah Dibayar.
- Perubahan status harus memiliki feedback berhasil/gagal.

### 5.7 Pengiriman

- Daftar pesanan dan informasi pengiriman.
- Catat informasi pengiriman sesuai data yang disepakati.
- Status: Belum Dikirim / Sudah Dikirim.
- Status tidak boleh hanya berubah secara visual; harus tersimpan.

### 5.8 Laporan Pesanan

- Filter periode PO.
- Ringkasan hasil sesuai periode.
- Tabel laporan yang rapi.
- Tombol “Cetak Laporan”.
- Sediakan print stylesheet: sembunyikan sidebar, topbar, tombol, dan kontrol filter yang tidak dibutuhkan pada hasil cetak.
- Tampilkan tanggal cetak dan periode laporan.

## 6. Design Tokens dan Komponen

Komponen reusable minimum:
- `Button` (primary, secondary, outline, danger, disabled, loading).
- `Input`, `Textarea`, `Select`, `DateTimeInput`.
- `Card`, `StatCard`, `Badge`, `Modal`, `ConfirmDialog`.
- `Table`, `EmptyState`, `ErrorState`, `Skeleton`.
- `PageHeader`, `Sidebar`, `Topbar`, `Toast`.
- `ProductCard`, `OrderStatus`, `PriceDisplay`.

Semua komponen harus mendukung:
- Focus state yang terlihat.
- Disabled state.
- Error/invalid state jika relevan.
- Label yang aksesibel.
- Interaksi keyboard dasar.

## 7. Responsive Breakpoints

| Ukuran | Target |
|---|---|
| Mobile | ≤ 639 px |
| Tablet | 640–1023 px |
| Desktop | ≥ 1024 px |

Pedoman:
- Mobile: satu kolom untuk form dan katalog 1–2 kolom sesuai ruang.
- Tablet: katalog 2–3 kolom; admin memakai navigasi ringkas.
- Desktop: katalog 3–4 kolom; admin memakai sidebar dan tabel.
- Hindari overflow horizontal pada halaman, kecuali tabel yang memang memakai scroll terkontrol.

## 8. Micro-interactions dan Feedback

- Hover dan focus singkat, tidak berlebihan.
- Toast untuk aksi berhasil/gagal.
- Dialog konfirmasi untuk aksi hapus.
- Loading skeleton pada pemuatan daftar.
- Empty state dengan instruksi yang relevan.
- Form mempertahankan input saat validasi gagal.
- Tombol submit mencegah double-click selama proses berjalan.

## 9. Arah Visual yang Harus Dihindari

- Warna neon/glow futuristik berlebihan.
- Gradient ramai yang mengurangi keterbacaan.
- Terlalu banyak kartu bertumpuk.
- Font dekoratif untuk teks operasional.
- Foto produk dengan rasio tidak konsisten.
- Status hanya dibedakan melalui warna tanpa label.
- Data dummy yang terlihat seperti data nyata pada lingkungan produksi.

## 10. Checklist Review UI

- [ ] Warna mengikuti palet Brown & Cream.
- [ ] Konsistensi tipografi, radius, spacing, dan ikon.
- [ ] Beranda menampilkan informasi PO.
- [ ] Katalog menampilkan foto, harga, dan ukuran.
- [ ] Form pemesanan memiliki validasi dan ringkasan.
- [ ] Login admin jelas dan aman secara tampilan.
- [ ] Dashboard hanya memuat ringkasan yang disepakati.
- [ ] Modul admin mudah dipindai dan digunakan.
- [ ] Status pembayaran/pengiriman memiliki label teks.
- [ ] Laporan memiliki tampilan cetak yang rapi.
- [ ] Tampilan mobile, tablet, dan desktop diperiksa.
