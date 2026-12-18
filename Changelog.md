# Changelog

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.0.0/).

## [1.0.0] - 2026-12-18

### Added
- Aplikasi PHP 8 native + MySQL (PDO prepared statements) untuk alur pembayaran tagihan **myUMM Parent (PRD Only)**.
- 7 layar terhubung: `index.php` (Keuangan & Empty State), `pilih.php` (Langkah 1/3), `ringkasan.php` (Langkah 2/3), `bayar.php` (Langkah 3/3), `berhasil.php`, `error.php`, dan `wireframe.php` (grid 7 layar).
- Skema database (`database/schema.sql`) dan data contoh (`database/seed.sql`) untuk tabel `guardians`, `students`, `bills`, `payments`, dan `notifications`.
- Keamanan dasar: token CSRF pada seluruh form `POST`, output escaping (`htmlspecialchars`), validasi input, serta `config.sample.php` + `.gitignore`.
- Konfigurasi kontainer (`Dockerfile`, `docker-compose.yml`), panduan deploy (`DEPLOY.md`), dan catatan build (`BUILD-NOTES-A.md`).
- Screenshot verifikasi seluruh alur dan `wireframe.php` di folder `screenshots/`.
- Link website: `[isi link website]`.
