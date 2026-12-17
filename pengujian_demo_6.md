# Panduan Pengujian & Cara Import Postman — Demo Modul 6

---

## 0. Persiapan Terminal Sebelum Demo

1. Nyalakan **Laragon** $\rightarrow$ klik **Start All** (pastikan **MySQL** menyala hijau).
2. **Terminal 1 (Backend Laravel — Terminal Laragon):**
   ```cmd
   cd /d "D:\perkuliahan_semester_5\praktikum\web\web\demo_modul6\backend"
   php artisan migrate:fresh --seed
   php artisan storage:link
   php artisan serve
   ```
   *(Server API berjalan di `http://127.0.0.1:8000`.)*
3. **Terminal 2 (Frontend Vite):**
   ```cmd
   cd /d "D:\perkuliahan_semester_5\praktikum\web\web\demo_modul6\frontend"
   npm run dev
   ```
   *(Buka browser di `http://localhost:5173`.)*

> **Akun Seeder:**
> - **User:** `alice@flipplay.test` / `password`
> - **Creator:** `creator@flipplay.test` / `password`

---

## 1. Alur Uji Utama di Browser (Urutan Demo 1:1 Modul Hal. 25–26)

1. **Akses sebagai Guest (`http://localhost:5173`):**
   - Katalog FlipPlay tampil dari database asli (`GET /api/media`).
   - Menu **Creator Studio** dan section **Daftar Saya** **tidak muncul**.
   - Coba ketik manual `http://localhost:5173/creator.html` $\rightarrow$ otomatis dialihkan ke `/login.html`.
2. **Register & Login sebagai `user`:**
   - Buka **Daftar** (`/register.html`) $\rightarrow$ uji kirim kosong dulu (tampil error `422` per field), lalu isi akun baru valid $\rightarrow$ berhasil terdaftar otomatis dengan role `user`.
   - Login (`/login.html`) memakai akun baru atau `alice@flipplay.test` / `password`.
   - Cek DevTools (`Application -> Local Storage`): `flipplay_token` tersimpan.
   - Di halaman utama: nama user `(user)` tampil, tombol **+ Daftar Saya** berfungsi (`POST /api/users/{id}/collection`), tetapi menu **Creator Studio tetap tidak muncul**.
   - Coba ketik manual `http://localhost:5173/creator.html` $\rightarrow$ muncul panel **Akses Ditolak (403 Forbidden)**.
3. **Logout (`POST /api/auth/logout`):**
   - Klik **Logout** di navbar $\rightarrow$ di tab Network terlihat `POST /api/auth/logout` (`200 OK`), `flipplay_token` terhapus dari `localStorage`, dan diarahkan ke `/login.html`.
4. **Login sebagai `creator` (`creator@flipplay.test` / `password`):**
   - Di navbar kini muncul menu **Creator Studio**.
5. **Creator Studio & Upload Cover (`FormData`):**
   - Buka **Creator Studio** (`/creator.html`).
   - Uji kirim form kosong $\rightarrow$ error validasi `422` tampil per field.
   - Isi form konten baru (misal judul `Inception`, type `movie`, genre `Sci-Fi`, rating `8.8`, tahun `2010`, durasi `148`, sutradara `Christopher Nolan`) + pilih file gambar `.jpg`/`.png` $\rightarrow$ klik **Publikasikan Konten**.
   - Konten baru beserta gambar cover langsung tampil di **Konten Saya** dan di halaman utama (`/index.html`).
   - Klik **Buka Cover** / **Lihat URL** $\rightarrow$ file gambar terbuka langsung dari `http://127.0.0.1:8000/storage/media/...`.
   - Uji **Edit** (ganti rating/gambar $\rightarrow$ `POST` + `_method=PATCH`) dan **Hapus** (`DELETE`).
6. **Uji Error Koneksi:**
   - *(Opsional jika diminta aslab)*: hentikan `php artisan serve` sementara lalu refresh browser $\rightarrow$ muncul pesan error koneksi rapi di UI.

---

## 2. Cara Import Postman Collection (Ringkas — 10 Request Siap Pakai)

1. Buka aplikasi **Postman**.
2. Klik tombol **Import** (pojok kiri atas).
3. Pilih atau drag-and-drop file:
   `D:\perkuliahan_semester_5\praktikum\web\web\demo_modul6\postman\FlipPlay_Modul6.postman_collection.json`
4. Koleksi **FlipPlay API — Demo Modul 6** langsung muncul lengkap dengan 10 request berurutan (`01` s/d `10`) dan variabel otomatis (`base_url`, `user_token`, `creator_token`).
5. **Cara cepat menjalankan:**
   - Jalankan **03. Login User Biasa** $\rightarrow$ `user_token` tersimpan otomatis oleh script.
   - Jalankan **04. User Akses Creator Studio** $\rightarrow$ langsung dapat **`403 Forbidden`**.
   - Jalankan **05. Login Creator** $\rightarrow$ `creator_token` tersimpan otomatis.
   - Di **06. Creator Upload Konten + Cover**, cukup pilih 1 file gambar pada baris `file_path` lalu klik **Send** $\rightarrow$ **`201 Created`**.
   - Jalankan **10. Logout User**, lalu jalankan ulang **04** $\rightarrow$ langsung ditolak **`401 Unauthorized`**.
