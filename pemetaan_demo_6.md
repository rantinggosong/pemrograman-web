# Pemetaan & Checklist Rubrik — Demo Modul 6 (FlipPlay Full-Stack)

Dokumen ini memetakan **100% Rubrik Demo Modul 6** (`modul 6.pdf` halaman 25–27) ke lokasi file tepat di dalam monorepo `demo_modul6/`.

---

## 1. Peta Rubrik Penilaian Demo (Total 80% Demo + 10% Pemahaman)

| No | Aspek Rubrik (Hal. 27) | Bobot | File yang Dibuka Saat Demo | Status |
| :---: | :--- | :---: | :--- | :---: |
| 1 | **Autentikasi JWT di frontend** (login, simpan & lampirkan token, logout) | **20%** | • `frontend/login.html` & `frontend/src/pages/login.js`<br>• `frontend/register.html` & `frontend/src/pages/register.js`<br>• `frontend/src/services/storage.js`<br>• `frontend/src/services/api.js`<br>• `frontend/src/utils/dom.js` (`performLogout`) | `[x]` |
| 2 | **Role-based UI** (akses Creator Studio menyesuaikan role pengguna) | **20%** | • `frontend/src/utils/dom.js` (`renderNavbar` — cek `user?.role === 'creator'`)<br>• `frontend/creator.html` & `frontend/src/pages/creator.js` (`initializeStudio` + panel `403 Forbidden`)<br>• `backend/app/Http/Middleware/CheckRole.php` & `backend/routes/api.php` | `[x]` |
| 3 | **File upload (`FormData`) & tampilan file via URL publik** | **10%** | • `frontend/src/pages/creator.js` (`handleMediaSubmit` — `FormData` + `_method=PATCH`)<br>• `frontend/src/pages/home.js` (`createMediaCard` — `media.file_url`)<br>• `backend/app/Services/MediaStorageService.php` & `backend/app/Http/Resources/MediaResource.php` | `[x]` |
| 4 | **Loading state & error message pada seluruh proses fetch** | **10%** | • `frontend/src/pages/home.js` (`fetchCatalog`, `fetchUserCollection`, `addToCollection`, `removeFromCollection`)<br>• `frontend/src/pages/login.js` & `register.js` (`401` & `422` per field)<br>• `frontend/src/pages/creator.js` (`401`, `403`, `422` per field, network error) | `[x]` |
| 5 | **Base URL API sebagai environment variable terpusat** | **10%** | • `frontend/.env` & `frontend/.env.example` (`VITE_API_BASE_URL`)<br>• `frontend/src/config/env.js` (`import.meta.env.VITE_API_BASE_URL`)<br>• `frontend/src/services/api.js` | `[x]` |
| 6 | **Dokumentasi project** (`README`, `.env.example`, dokumentasi endpoint Auth & Role, Postman Collection) | **10%** | • `README.md`<br>• `backend/.env.example` & `frontend/.env.example`<br>• `API.md` (kolom `Method`, `Endpoint`, `Auth`, `Role`, `Deskripsi`)<br>• `postman/FlipPlay_Modul6.postman_collection.json` | `[x]` |
| 7 | **Pemahaman** (ketepatan menjawab pertanyaan saat demo) | **10%** | Lihat Bank Tanya-Jawab di bagian bawah dokumen ini. | `[x]` |

---

## 2. Checklist Ketentuan Pengerjaan (Hal. 25)

- `[x]` Melanjutkan API FlipPlay dari Demo Modul 5 (tidak membangun ulang dari nol).
- `[x]` Menyediakan halaman `register.html` dan `login.html`.
- `[x]` Menyimpan token JWT dari respons API setelah login (`localStorage`).
- `[x]` Menghapus token dan memanggil `POST /api/auth/logout` saat pengguna keluar.
- `[x]` Melampirkan token (`Authorization: Bearer <token>`) di setiap request protected route via `apiRequest()`.
- `[x]` Menyesuaikan tampilan Creator Studio berdasarkan role (`user` vs `creator`).
- `[x]` Tidak menampilkan menu Creator Studio kepada `guest` maupun `user`, serta menolak akses langsung ke `creator.html`.
- `[x]` Form upload file menggunakan `FormData` (tanpa set manual header `Content-Type`).
- `[x]` Menampilkan gambar cover dari `file_url` backend di katalog utama & Creator Studio.
- `[x]` Menampilkan loading state & error message (termasuk validasi `422` per field) pada seluruh proses `fetch`.
- `[x]` Base URL API tersentralisasi melalui environment variable (`VITE_API_BASE_URL`).
- `[x]` Menyediakan `README.md`, `.env.example`, `API.md` (memuat Method, Endpoint, Auth, Role, Deskripsi), dan Postman Collection.
- `[x]` Rendering konten API memakai `textContent` / DOM API (bukan `innerHTML` mentah) untuk mencegah XSS pencurian token `localStorage`.

---

## 3. Bank Tanya-Jawab Pemahaman Aslab (Bobot 10%)

| Pertanyaan yang Sering Ditanyakan | Jawaban Singkat & Tepat |
| :--- | :--- |
| **1. Kenapa tidak pakai `innerHTML` untuk merender judul/genre dari API?** | Karena token JWT disimpan di `localStorage`. Jika ada celah XSS lewat `innerHTML`, skrip jahat dari input user bisa membaca `localStorage` dan mencuri token (*account takeover*). Memakai `textContent` mencegah eksekusi skrip. |
| **2. Kenapa `FormData` tidak boleh diberi header `Content-Type` secara manual?** | Browser otomatis mengisi `Content-Type: multipart/form-data; boundary=...`. Jika diisi manual, `boundary` hilang dan PHP/Laravel gagal mem-parsing field dan file. |
| **3. Kenapa update dengan file memakai `POST` + `_method=PATCH`?** | PHP native tidak mem-parsing body `multipart/form-data` untuk method `PATCH`/`PUT`. Laravel menyediakan *method spoofing* (`_method=PATCH`) agar request `POST` diperlakukan sebagai `PATCH` oleh router. |
| **4. Apakah menyembunyikan menu Creator Studio di frontend saja sudah aman?** | Tidak. Frontend hanya untuk UX (*Role-based UI*). Proteksi keamanan sebenarnya tetap berada di backend melalui middleware `auth:api` (`401`) dan `role:creator` (`403 Forbidden`). |
| **5. Kenapa logout harus memanggil `POST /api/auth/logout`, bukan cuma `localStorage.removeItem`?** | Menghapus token di `localStorage` hanya menghapus di sisi browser; token lama masih valid di server sampai kadaluarsa. Memanggil `/api/auth/logout` memasukkan token ke **blacklist** JWT sehingga langsung ditolak `401`. |
