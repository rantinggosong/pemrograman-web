# Panduan Pengujian Langsung — Codelab Modul 6

> **Catatan:** Codelab Modul 6 **tidak menggunakan Postman**. Seluruh pengujian dilakukan langsung melalui **Browser (Live Server)** yang terhubung ke backend Laravel (`php artisan serve`).

---

## 0. Persiapan Sebelum Mulai (Terminal Laragon & Live Server)

1. Pastikan **Laragon (MySQL)** menyala hijau.
2. Buka Terminal Laragon (`λ`), masuk ke folder `backend`, lalu jalankan server Laravel:
   ```cmd
   cd /d "D:\perkuliahan_semester_5\praktikum\web\web\codelab_module 4-6\CODELAB-4-WEB\backend"
   php artisan serve
   ```
   *(Pastikan berjalan di `http://127.0.0.1:8000`.)*
3. Di VS Code / IDE, klik kanan `CODELAB-4-WEB/frontend/index.html` $\rightarrow$ **Open with Live Server** (berjalan di `http://127.0.0.1:5500/frontend/index.html` atau `http://127.0.0.1:5500/index.html`).

---

## 1. Pengujian Poin 1 — Base URL API Tersentralisasi (2%)

**Yang diperlihatkan (Kode):**
1. Buka `CODELAB-4-WEB/frontend/js/config.js` $\rightarrow$ tunjukkan `API_BASE_URL = 'http://127.0.0.1:8000/api'`.
2. Buka `CODELAB-4-WEB/frontend/js/app.js` $\rightarrow$ tunjukkan `import { API_BASE_URL } from './config.js'` dan pemakaiannya di `fetchBooks()` serta `submitBook()` (tidak ada URL hardcode berulang).
3. *(Opsional jika ditanya CORS)* Buka `CODELAB-4-WEB/backend/config/cors.php` $\rightarrow$ tunjukkan `allowed_origins` sudah berisi `http://127.0.0.1:5500`.

**Verifikasi:**
- Buka DevTools browser (`F12`) $\rightarrow$ tab **Console** & **Network**: tidak ada error `"blocked by CORS policy"` saat halaman dimuat.

---

## 2. Pengujian Poin 2 — Integrasi GET Katalog Buku, Loading & Error State (4%)

**Yang diperlihatkan (Kode):**
- Buka `CODELAB-4-WEB/frontend/js/app.js` pada fungsi `fetchBooks()`, `setCatalogStatus()`, dan `renderCatalog()`.

**Langkah Uji di Browser (UI):**
1. **Uji Data Asli & Loading State:**
   - Refresh halaman di browser (atau klik tombol **Muat Ulang**).
   - Teks status *"Memuat data buku..."* muncul sesaat sebelum respons tiba.
   - Daftar buku dari database asli tampil lengkap (`#id`, judul, penulis, status `Tersedia`/`Dipinjam`, nama peminjam jika ada, serta lampiran file jika ada).
2. **Uji Error State (Server Mati / Koneksi Gagal):**
   - Hentikan sementara `php artisan serve` di Terminal Laragon (`Ctrl + C`).
   - Klik tombol **Muat Ulang** di halaman web.
   - **Hasil yang diharapkan:** Daftar buku dibersihkan dan muncul kotak pesan error merah: *"Gagal memuat data buku. Periksa koneksi server backend atau konfigurasi CORS."*
   - Jalankan kembali `php artisan serve`, lalu klik **Muat Ulang** $\rightarrow$ katalog buku kembali tampil normal.

---

## 3. Pengujian Poin 3 — Integrasi POST Form Tambah Buku, Sukses (201) & Error 422 per Field (4%)

**Yang diperlihatkan (Kode):**
- Buka `CODELAB-4-WEB/frontend/index.html` $\rightarrow$ tunjukkan `<form id="book-form" novalidate>` dan elemen `#error-title`, `#error-author`, `#error-file_path`.
- Buka `CODELAB-4-WEB/frontend/js/app.js` $\rightarrow$ tunjukkan `submitBook()` dan `renderFieldErrors()` (menangani `response.status === 422` per field tanpa `alert()` generik).

**Langkah Uji di Browser (UI):**
1. **Uji Skenario Gagal Validasi (`422 Unprocessable Entity`):**
   - Biarkan input **Judul Buku** dan **Penulis** dalam keadaan kosong.
   - Klik **Simpan Buku**.
   - **Hasil yang diharapkan:** Tidak ada popup `alert()`. Di bawah input **Judul Buku** muncul teks merah *"Judul buku wajib diisi"*, dan di bawah input **Penulis** muncul *"Nama penulis wajib diisi"*. (Di tab Network DevTools terlihat status `422`).
2. **Uji Skenario Sukses (`201 Created`) Tanpa Reload:**
   - Isi **Judul Buku**: `Clean Architecture`
   - Isi **Penulis**: `Robert C. Martin`
   - *(Opsional)* Pilih file gambar `.jpg`/`.png` pada **Sampul / Lampiran**.
   - Klik **Simpan Buku**.
   - **Hasil yang diharapkan:**
     - Pesan sukses *"Buku berhasil ditambahkan."* tampil di bawah form.
     - Form otomatis kosong kembali (`reset()`).
     - Buku baru langsung muncul di **Daftar Buku** tanpa me-reload halaman browser.
3. **Uji Hapus Data (`DELETE /api/books/{id}` — Tambahan CRD):**
   - Klik tombol **Hapus** di sebelah **Lihat File** pada buku yang baru ditambahkan.
   - **Hasil yang diharapkan:** Buku terhapus dari database (beserta file lampirannya di `storage/app/public`) dan langsung hilang dari daftar tanpa reload halaman.
