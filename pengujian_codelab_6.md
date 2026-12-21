# Panduan Pengujian Langsung — Codelab Modul 6 (Versi Terbaru)

> **Catatan:** Codelab Modul 6 **tidak menggunakan Postman**. Seluruh pengujian dilakukan langsung di **Browser (Live Server)** + **DevTools (`F12` -> Network)** sesuai 5 output yang diharapkan pada `modul_6_terbaru.pdf` halaman 27.

---

## 0. Persiapan Sebelum Maju (Terminal Laragon & Live Server)

1. Pastikan **Laragon (MySQL)** menyala hijau.
2. Buka Terminal Laragon (`λ`) lalu jalankan backend Laravel:
   ```cmd
   cd /d "D:\perkuliahan_semester_5\praktikum\web\web\codelab_module 4-6\CODELAB-4-WEB\backend"
   php artisan serve
   ```
3. Klik kanan `CODELAB-4-WEB/frontend/index.html` $\rightarrow$ **Open with Live Server** (`http://127.0.0.1:5500`).
4. Buka **DevTools (`F12`) $\rightarrow$ tab `Network` (filter `Fetch/XHR`)** agar status `200`, `201`, `422`, dan ketiadaan request saat cancel delete terlihat jelas oleh aslab.

---

## 1. Pengujian Rubrik 1 — Konfigurasi Terpusat Lewat `apiFetch` (5%)

**Yang diperlihatkan (Kode):**
1. Buka `frontend/js/config.js` $\rightarrow$ tunjukkan `API_BASE_URL` disimpan dalam satu variabel terpusat.
2. Buka `frontend/js/api.js` $\rightarrow$ tunjukkan fungsi **`apiFetch(endpoint, options)`** yang menangani URL, header (`Accept`, `Content-Type`, `Authorization`), dan pengecekan `response.ok` di satu tempat.
3. Buka `frontend/js/index.js` $\rightarrow$ tunjukkan `fetchBooks()`, `submitBook()`, dan `deleteBook()` semuanya memanggil `apiFetch(...)` tanpa menulis ulang `fetch()` maupun base URL.
4. *(Jika ditanya CORS)* Buka `backend/config/cors.php` $\rightarrow$ `allowed_origins` mencakup `http://127.0.0.1:5500`.

---

## 2. Pengujian Rubrik 2 — `GET`, `POST`, `DELETE` Buku (5%)

### A. Uji `GET /api/books` (Loading State, Data Asli, Error State)
1. Refresh halaman / klik **Muat Ulang** $\rightarrow$ muncul status *"Memuat data buku..."* sesaat, lalu daftar buku asli dari database MySQL tampil (`200 OK` di tab Network).
2. *(Uji Error State)*: Hentikan sementara `php artisan serve` (`Ctrl + C`), klik **Muat Ulang** $\rightarrow$ tampil pesan error merah *"Gagal memuat data buku..."*. Nyalakan kembali `php artisan serve` lalu klik **Muat Ulang**.

### B. Uji `POST /api/books` (Gagal `422` per Field & Sukses `201` Tanpa Reload)
1. **Data tidak valid (`422`):** Kosongkan **Judul Buku** & **Penulis**, klik **Simpan Buku** $\rightarrow$ muncul pesan error merah tepat di bawah masing-masing input (*"Judul buku wajib diisi"*, *"Nama penulis wajib diisi"*), **bukan `alert()` generik**.
2. **Data valid (`201`):** Isi **Judul Buku** (misal `Clean Code`) & **Penulis** (`Robert C. Martin`), klik **Simpan Buku** $\rightarrow$ tombol sempat disabled (`Menyimpan...` anti double-submit), form ter-reset, dan buku baru langsung muncul di daftar **tanpa reload halaman**.

### C. Uji `DELETE /api/books/{id}` (Konfirmasi Cancel vs OK)
1. **Uji Batal (Cancel):** Klik tombol **Hapus** pada salah satu buku $\rightarrow$ muncul dialog konfirmasi browser $\rightarrow$ klik **Cancel / Batal**.
   - **Hasil:** Buku tetap ada dan di tab **Network tidak ada request `DELETE` yang terkirim**.
2. **Uji Konfirmasi (OK):** Klik **Hapus** lagi $\rightarrow$ klik **OK**.
   - **Hasil:** Request `DELETE /api/books/{id}` terkirim (`200 OK`), buku langsung hilang dari daftar UI dan terhapus di database.
