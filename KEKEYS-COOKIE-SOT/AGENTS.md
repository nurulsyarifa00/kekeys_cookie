# AGENTS.md — Kekeys Cookie

Dokumen ini adalah kontrak kerja untuk AI coding agent dan kontributor teknis. Dokumen ini tidak menggantikan SOT; jika terjadi konflik, hentikan pekerjaan dan minta keputusan pengguna.

## 1. Sumber Kebenaran

Sebelum bekerja, baca:
1. `PRD.md`
2. `UI-GUIDELINE.md`
3. `IMPLEMENTATION_PLAN.md`
4. `AGENTS.md`

Urutan prioritas:
- Scope dan perilaku produk: `PRD.md`.
- Visual dan interaksi: `UI-GUIDELINE.md`.
- Urutan fase dan checkpoint: `IMPLEMENTATION_PLAN.md`.
- Aturan kerja agent: dokumen ini.

## 2. Kontrak Scope

Bangun hanya sistem Pre-Order Kekeys Cookie dengan fitur pelanggan dan admin yang tercantum pada PRD.

Dilarang menambahkan fitur, aktor, integrasi, layanan berbayar, atau alur bisnis baru tanpa persetujuan eksplisit pengguna. Jangan mengubah React + Vite sebagai baseline frontend tanpa persetujuan.

Jangan mengasumsikan backend, database, payment gateway, WhatsApp API, hosting, atau storage provider telah dipilih.

## 3. Kontrak Persetujuan Fase

- Kerjakan hanya fase aktif yang disetujui.
- Jangan memulai fase berikutnya secara otomatis.
- Di akhir fase, tampilkan ringkasan hasil, file berubah, cara verifikasi, hasil tes, dan hal yang belum selesai.
- Ubah status menjadi `REVIEW_REQUIRED`, lalu berhenti.
- Tunggu persetujuan eksplisit pengguna.
- Jika pengguna meminta revisi, revisi fase aktif; jangan melompat fase.
- Jika instruksi ambigu atau bertentangan, tanyakan sebelum mengubah kode.

## 4. Kontrak Repository

- Inspeksi struktur dan status repository sebelum mengedit.
- Jangan menghapus, mengganti nama, atau menimpa file existing tanpa alasan dan persetujuan.
- Pertahankan konvensi proyek yang sudah berjalan jika tidak bertentangan dengan SOT.
- Jangan membuat file duplikat hanya untuk menghindari membaca implementasi existing.
- Perubahan harus kecil, terarah, dan mudah ditinjau.
- Jangan mengubah konfigurasi environment atau dependency tanpa kebutuhan fase aktif.

## 5. Standar Frontend

- Gunakan React + Vite.
- Gunakan komponen reusable dan pemisahan berdasarkan fitur.
- Hindari komponen raksasa yang mencampur banyak tanggung jawab.
- Gunakan nama variabel, komponen, dan fungsi yang deskriptif.
- Hindari duplikasi logika.
- Sediakan state loading, empty, error, success, dan disabled jika relevan.
- Pastikan form memiliki label, validasi, dan pesan yang jelas.
- Pastikan interaksi penting dapat digunakan dengan keyboard.
- Terapkan responsive behavior sesuai UI-GUIDELINE.
- Gunakan Bahasa Indonesia untuk teks antarmuka kecuali istilah teknis/brand yang wajar.

## 6. Standar Visual

- Ikuti palet Brown & Cream pada `UI-GUIDELINE.md`.
- Jangan menambahkan tema warna alternatif tanpa persetujuan.
- Jaga konsistensi typography, spacing, radius, shadow, dan ikon.
- Hindari neon/glow berlebihan dan animasi yang mengganggu.
- Jangan menampilkan data mock seolah-olah data produksi.
- Foto produk harus memiliki fallback.

## 7. Data, Keamanan, dan Integrasi

- Jangan menaruh password, token, API key, atau secret di source code.
- Jangan menyimpan password admin dalam bentuk plain text.
- Jangan menganggap validasi frontend cukup untuk keamanan; validasi server dibutuhkan saat backend tersedia.
- Jangan membuat integrasi eksternal sebelum provider dan kontraknya disetujui.
- Harga pada transaksi harus menjadi snapshot agar histori tidak berubah ketika harga produk diperbarui.
- Aturan pengurangan stok harus mengikuti keputusan bisnis yang disetujui.
- Jangan mengarang data pelanggan atau transaksi nyata.

## 8. Pengujian dan Pelaporan

Sebelum menyerahkan fase:
- Jalankan pemeriksaan yang tersedia dan relevan (misalnya lint, test, build).
- Jangan mengklaim tes berhasil jika tidak dijalankan.
- Laporkan command yang dijalankan dan hasilnya.
- Catat bug, keterbatasan, dan asumsi yang masih terbuka.
- Pastikan tidak ada perubahan di luar fase aktif.

## 9. Format Laporan Akhir Fase

Gunakan format:
1. **Fase:** nama dan status.
2. **Hasil:** ringkasan deliverable.
3. **File berubah:** daftar file.
4. **Verifikasi:** command dan hasil.
5. **Catatan:** keputusan/risiko yang masih terbuka.
6. **Preview:** tautan/screenshot atau instruksi melihat hasil bila tersedia.
7. **Checkpoint:** minta persetujuan untuk melanjutkan.

Akhiri dengan pertanyaan persetujuan yang spesifik, misalnya:
“Apakah hasil Phase 1 ini disetujui untuk melanjutkan ke Phase 2?”

## 10. Larangan

- Jangan melanjutkan fase tanpa persetujuan.
- Jangan memperluas scope secara sepihak.
- Jangan menghapus data atau file pengguna tanpa izin.
- Jangan mengklaim integrasi/backend sudah berjalan jika hanya mock.
- Jangan menambahkan dependency atau layanan berbayar tanpa alasan dan persetujuan.
- Jangan menyembunyikan error, kegagalan tes, atau keputusan yang belum ditetapkan.
