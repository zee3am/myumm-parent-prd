# Build Notes — Repo A (PRD Only)

Catatan jujur proses pengerjaan Repo A (`myumm-parent-prd`) yang dibangun hanya dari spesifikasi PRD pada prompt Worksheet 13.

- **Tanggal pengerjaan:** 18 Desember 2026
- **Waktu kasar pengerjaan:** ~15 menit (17:39 – 17:54 WIB)
- **Jumlah iterasi/perbaikan:** 1 iterasi perbaikan minor
  1. Perbaikan typo variabel `$safeClass` -> `$bodyClass` pada `includes/layout.php` saat penulisan awal sebelum pengujian browser.
- **Masalah yang muncul saat build:**
  1. MySQL lokal (Laragon) belum aktif sebagai Windows service, sehingga perlu dijalankan manual via `mysqld.exe --console` untuk verifikasi database.
  2. Docker tidak terpasang di mesin pengembangan, sehingga verifikasi lokal dilakukan dengan `php -S 127.0.0.1:8081` + MySQL 8.0.30, sementara `Dockerfile` dan `docker-compose.yml` disiapkan sesuai spesifikasi.
- **Hasil verifikasi akhir:**
  - Alur Ya (Bayar tagihan utama → DB status berubah menjadi `lunas`), alur Tidak (ganti ke tagihan praktikum), Error State + Coba Lagi, Empty State + Kembali, serta `wireframe.php` (7 layar) semuanya lulus pengujian otomatis di Chromium tanpa error JS/PHP.
