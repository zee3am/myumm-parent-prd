# myUMM Parent — Prototype Keuangan (Repo A: PRD Only)

- **Link Website:** [isi link website]
- **Status:** Prototype tugas kuliah Rekayasa Interaksi (bukan aplikasi resmi kampus). Seluruh data mahasiswa, nominal tagihan, dan nomor referensi adalah **data contoh (dummy)**.

---

## 1. Konteks Produk & PRD

- **Produk:** myUMM Parent, aplikasi untuk orang tua/wali mahasiswa. Fokus: alur membayar tagihan semester anak pada menu Keuangan.
- **Persona:** Bu Ratna (nama samaran), ± 45 tahun, orang tua/wali mahasiswa, kemampuan teknologi menengah, memakai ponsel, takut salah bayar dan sering bertanya ke anak untuk memastikan.
- **Masalah Utama:**
  - Setelah menekan "Bayar Tagihan", pengguna masih harus memilih tagihan lagi tanpa penjelasan.
  - Nama tagihan mirip sehingga takut salah pilih.
  - Tidak ada petunjuk langkah berikutnya.
  - Pengguna bergantung pada anak untuk memastikan.
  - Notifikasi status terasa terlambat.
- **Tujuan:** Pengguna dapat membayar tagihan semester anak dengan cepat dan yakin benar, tanpa perlu bertanya ke orang lain.
- **Non-goals:** Mengubah sistem pembayaran sungguhan; menambah menu di luar alur tagihan.

### User Needs & Prioritas
- **N1 (Should):** Melihat ringkasan tagihan semester berjalan sendiri.
- **N2 (Must):** Kejelasan fungsi "Bayar Tagihan" dan langkah berikutnya tanpa memilih ulang.
- **N3 (Must):** Mudah membedakan tagihan (jenis, semester, nominal, status).
- **N4 (Should):** Yakin tagihan benar sebelum membayar (ringkasan konfirmasi).
- **N5 (Could):** Informasi status pembayaran.

### Functional Requirements
- **FR-1 (N1):** Halaman Keuangan menampilkan ringkasan tagihan semester berjalan (nama, nominal, status, batas bayar).
- **FR-2 (N2):** Tombol "Bayar Tagihan" membawa ke tagihan relevan; bila perlu memilih, tampilkan alasan dan langkah berikutnya.
- **FR-3 (N3):** Tiap tagihan menampilkan jenis, semester, nominal, status (badge).
- **FR-4 (N2, N3):** Penanda langkah dan keterangan langkah berikutnya di tiap halaman alur.
- **FR-5 (N4):** Ringkasan konfirmasi sebelum pembayaran final.
- **FR-6 (N5):** Halaman hasil pembayaran menampilkan status dan info notifikasi.

### UX Requirements
- **UXR-1:** Maksimal 1 langkah pemilihan setelah "Bayar Tagihan".
- **UXR-2:** ≥ 4 dari 5 peserta uji memilih tagihan benar pada percobaan pertama.
- **UXR-3:** Petunjuk bahasa sederhana, maksimal 2 kalimat per langkah, terbaca tanpa menggulir.
- **UXR-4:** Pengguna dapat memverifikasi tagihan sendiri; ringkasan terlihat sebelum tombol bayar akhir.
- **UXR-5:** Notifikasi/status diterima sebelum batas waktu pembayaran.

---

## 2. Cara Menjalankan Secara Lokal

### Opsi A: PHP Built-in Server + MySQL Lokal
1. Buat database MySQL `myumm_parent_prd`, lalu impor `database/schema.sql` dan `database/seed.sql`.
2. Salin `config.sample.php` menjadi `config.php` dan sesuaikan kredensial MySQL Anda (`config.php` tidak di-commit ke Git).
3. Jalankan server PHP:
   ```bash
   php -S 127.0.0.1:8081
   ```
4. Buka di browser:
   - Aplikasi: `http://127.0.0.1:8081/index.php`
   - Wireframe 7 Layar: `http://127.0.0.1:8081/wireframe.php`

### Opsi B: Docker Compose (PHP 8.2 + MySQL 8.0)
```bash
docker compose up --build
```
Buka `http://localhost:8080/index.php` dan `http://localhost:8080/wireframe.php`.

Untuk panduan deploy ke hosting PHP gratis, lihat [DEPLOY.md](DEPLOY.md).
