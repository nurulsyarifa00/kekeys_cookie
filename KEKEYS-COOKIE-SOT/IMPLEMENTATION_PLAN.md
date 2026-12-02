# IMPLEMENTATION PLAN
## Kekeys Cookie — RAD (Rapid Application Development)

**Versi:** 1.0  
**Frontend baseline:** React + Vite  
**Aturan utama:** Setiap fase berhenti pada checkpoint dan hanya boleh dilanjutkan setelah persetujuan eksplisit pengguna.

---

## 1. Strategi RAD

Pengembangan dilakukan secara iteratif dengan prototyping, feedback pengguna, penyempurnaan, dan pengujian bertahap. Fase tidak boleh dilewati hanya karena agent merasa pekerjaan sudah siap.

### Siklus setiap fase
1. Baca PRD, UI-GUIDELINE, IMPLEMENTATION_PLAN, dan AGENTS.
2. Periksa kondisi repository sebelum mengubah file.
3. Kerjakan hanya deliverable fase aktif.
4. Jalankan pemeriksaan yang relevan.
5. Laporkan file yang dibuat/diubah, hasil tes, keterbatasan, dan keputusan yang masih dibutuhkan.
6. Tampilkan hasil/preview bila fase menghasilkan UI.
7. Berhenti dan minta persetujuan pengguna.
8. Lanjut hanya setelah pengguna menyatakan setuju secara jelas.

## 2. Batas Teknologi

- Frontend: React + Vite.
- Bahasa utama: JavaScript (gunakan TypeScript hanya jika disetujui).
- Styling: CSS modular atau pendekatan styling yang disetujui sebelum implementasi.
- Routing: pilih dan konfirmasi saat fase setup.
- Backend, database, autentikasi server, hosting, dan storage provider belum ditetapkan oleh brief. Jangan mengarang integrasi atau mengunci layanan sebelum persetujuan.
- Gunakan data mock hanya untuk prototipe UI dan beri label jelas bahwa data tersebut dummy.

## 3. Fase Pengembangan

### Phase 0 — Repository & Requirement Validation
**Tujuan:** memastikan kondisi awal dan menutup keputusan yang menghambat implementasi.

Aktivitas:
- Periksa repository dan file yang sudah ada.
- Pastikan dokumen SOT tersedia.
- Identifikasi apakah proyek sudah memiliki scaffold React + Vite.
- Susun daftar keputusan terbuka: data pelanggan, multi-item order, aturan stok, backend/database, dan detail pengiriman.
- Jangan menghapus atau menimpa file existing.

Deliverable:
- Ringkasan kondisi repository.
- Daftar keputusan yang perlu persetujuan.
- Rekomendasi urutan kerja.

**Checkpoint:** minta persetujuan sebelum Phase 1.

### Phase 1 — Foundation & Design System
**Tujuan:** menyiapkan fondasi frontend dan komponen visual.

Aktivitas:
- Setup/validasi React + Vite.
- Struktur folder berbasis fitur.
- Setup global styles, font, design tokens Brown & Cream.
- Implementasi komponen dasar: Button, Input, Card, Badge, Modal, Toast, EmptyState, Skeleton.
- Setup routing sesuai keputusan yang disetujui.

Deliverable:
- Aplikasi dapat dijalankan.
- Design system dasar.
- Halaman shell pelanggan dan admin tanpa fitur bisnis penuh.

**Checkpoint:** review struktur, konsistensi visual, dan responsive dasar.

### Phase 2 — Customer Experience Prototype
**Tujuan:** membangun alur pelanggan.

Aktivitas:
- Beranda dan status/jadwal PO.
- Katalog produk.
- Form pemesanan dengan pilihan produk, ukuran, jumlah, dan data diri.
- Ringkasan pesanan, validasi, loading, error, dan success state.
- Gunakan mock data jika backend belum disepakati.

Deliverable:
- Prototipe alur pelanggan yang dapat diuji dari beranda sampai konfirmasi pesanan.

**Checkpoint:** pengguna menyetujui tampilan dan alur pelanggan.

### Phase 3 — Admin Interface Prototype
**Tujuan:** membangun antarmuka seluruh modul admin sesuai scope.

Aktivitas:
- Login admin (UI dan alur sesuai kesiapan backend).
- Dashboard KPI.
- Produk dan stok.
- Periode PO.
- Pesanan dan input pesanan WhatsApp.
- Pembayaran.
- Pengiriman.
- Laporan dan print layout.

Deliverable:
- Prototipe admin lengkap dengan mock data yang ditandai.

**Checkpoint:** pengguna menyetujui navigasi, tabel, form, status, dan laporan.

### Phase 4 — Data & Backend Contract
**Tujuan:** mengunci rancangan integrasi sebelum menghubungkan data nyata.

Aktivitas:
- Konfirmasi backend, database, hosting, dan storage.
- Rancang entitas, relasi, validasi, dan kontrak API.
- Tetapkan autentikasi admin dan proteksi endpoint.
- Tetapkan aturan transaksi pesanan, stok, pembayaran, dan pengiriman.

Deliverable:
- Dokumen keputusan teknis dan kontrak API/data yang disetujui.
- Migration/schema plan jika diperlukan.

**Checkpoint:** persetujuan eksplisit sebelum integrasi backend.

### Phase 5 — Integration & Business Logic
**Tujuan:** mengganti mock data dengan integrasi nyata.

Aktivitas:
- Integrasi autentikasi admin.
- Integrasi katalog, produk, stok, periode PO.
- Simpan dan kelola pesanan online serta WhatsApp.
- Integrasi pencatatan pembayaran dan pengiriman.
- Integrasi laporan per periode PO.
- Tangani loading, error, validasi, dan kondisi jaringan.

Deliverable:
- Alur end-to-end terhubung dengan backend yang disetujui.

**Checkpoint:** demo integrasi dan persetujuan pengguna.

### Phase 6 — Testing, Hardening & UAT
**Tujuan:** memastikan fitur sesuai acceptance criteria.

Aktivitas:
- Uji alur pelanggan.
- Uji seluruh modul admin.
- Uji validasi stok dan periode PO.
- Uji status pembayaran/pengiriman.
- Uji filter dan cetak laporan.
- Uji responsive dan aksesibilitas dasar.
- Perbaiki bug yang berada dalam scope.

Deliverable:
- Checklist pengujian, daftar bug, hasil perbaikan, dan catatan UAT.

**Checkpoint:** pengguna menyetujui hasil uji.

### Phase 7 — Build & Handover
**Tujuan:** menyiapkan hasil untuk dijalankan/dipindahkan ke lingkungan target.

Aktivitas:
- Jalankan production build frontend.
- Periksa konfigurasi environment tanpa membocorkan secret.
- Siapkan instruksi instalasi dan menjalankan aplikasi.
- Siapkan catatan deployment sesuai platform yang sudah disetujui.
- Serahkan ringkasan fitur, batasan, dan pekerjaan lanjutan.

Deliverable:
- Build yang lolos pemeriksaan.
- Panduan setup/run/build.
- Catatan handover.

**Checkpoint:** persetujuan akhir pengguna.

## 4. Aturan Persetujuan

Status fase:
- `NOT_STARTED`
- `IN_PROGRESS`
- `REVIEW_REQUIRED`
- `APPROVED`
- `BLOCKED`

Aturan:
- Satu fase aktif pada satu waktu.
- Agent tidak boleh memulai fase berikutnya sebelum persetujuan eksplisit.
- “Lanjut” atau “setuju” hanya dianggap persetujuan jika konteksnya jelas merujuk pada checkpoint fase terakhir.
- Permintaan revisi mengembalikan fase aktif ke `IN_PROGRESS`.
- Perubahan scope harus dicatat dan disetujui sebelum dikerjakan.
- Jika keputusan penting belum tersedia, tandai `BLOCKED` dan ajukan pertanyaan yang paling penting; jangan membuat asumsi diam-diam.

## 5. Quality Gates

Sebelum fase dinyatakan `REVIEW_REQUIRED`:
- Tidak ada error build/lint yang diketahui dan belum dilaporkan.
- Perubahan hanya mencakup scope fase aktif.
- Tampilan mengikuti UI-GUIDELINE.
- Acceptance criteria fase dapat didemonstrasikan.
- Tidak ada kredensial/secret yang ditulis ke source control.
- Ringkasan perubahan dan cara verifikasi tersedia.

## 6. Risiko dan Mitigasi

| Risiko | Mitigasi |
|---|---|
| Backend belum dipilih | Prototipe UI memakai mock data; integrasi ditunda sampai keputusan disetujui. |
| Aturan stok belum jelas | Konfirmasi kapan stok berkurang sebelum business logic dibuat. |
| PO tutup saat pelanggan mengirim pesanan | Validasi periode di sisi server saat integrasi. |
| Data pesanan historis berubah | Simpan snapshot harga dan nama/varian pada detail transaksi. |
| File/foto produk gagal dimuat | Sediakan fallback dan validasi upload pada fase backend. |
| Perubahan scope di tengah fase | Catat change request dan minta persetujuan. |

## 7. Definition of Done Proyek

Proyek dapat diserahkan ketika:
- Seluruh fitur dalam PRD selesai dan telah diuji.
- Acceptance criteria terpenuhi atau pengecualian disetujui.
- UI konsisten dengan UI-GUIDELINE.
- Alur pelanggan dan admin berjalan sesuai aturan bisnis.
- Laporan dapat difilter dan dicetak.
- Panduan menjalankan/build tersedia.
- Pengguna menyetujui hasil akhir.
