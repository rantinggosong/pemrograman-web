Dokumen ini berada sejajar dengan folder project dan disusun sesuai urutan prioritas demo:
1. **Persiapan Terminal (Wajib 1x Sebelum Demo)**
2. **Peta Clean Architecture (Temukan File Rubrik 50% < 5 Detik)**
3. **Cheat Sheet Uji Postman (Secukupnya: Happy Path & Failure Path — 5%)**
4. **Bank Tanya-Jawab Pemahaman Aslab (Prioritas Utama — 30%)**

---

## 1. Persiapan Sebelum Demo (Jalankan di Terminal Laragon)

1. Nyalakan **Laragon** $\rightarrow$ klik **Start All** (pastikan **MySQL** menyala hijau).
2. *(Jika kamu me-rename folder `demo_modul4` menjadi `demo_modul4-5` secara manual, jalankan ulang `php artisan storage:link` sekali setelah rename).*
3. Masuk ke folder project di Terminal Laragon (`λ`), reset DB, cek route, lalu nyalakan server:
```cmd
cd /d "D:\perkuliahan_semester_5\praktikum\web\web\demo_modul4-5"
php artisan migrate:fresh --seed
php artisan route:list --path=api
php artisan serve
```

> **Akun Bawaan Seeder (`migrate:fresh --seed`):**
> - **User Biasa (`role: user`):** `alice@flipplay.test` | `bob@flipplay.test` (password: `password`)
> - **Creator (`role: creator`):** `creator@flipplay.test` (password: `password`)
> - **Media Awal:** `1` (*Sousou no Frieren*), `2` (*Shingeki no Kyojin*), `3` (*Spirited Away*), `4` (*Interstellar*)

---

## 2. Peta Clean Architecture (50% Demo — Mudah Dicari < 5 Detik)

| Rubrik Demo (50%) | Bobot | Lokasi File yang Dibuka | Fungsi Inti |
| :--- | :---: | :--- | :--- |
| **Autentikasi JWT** | **10%** | • `config/auth.php` & `config/jwt.php`<br>• `app/Models/User.php`<br>• `app/Http/Controllers/Api/AuthController.php`<br>• `app/Http/Requests/Auth/RegisterRequest.php` & `LoginRequest.php` | Guard `api` (`jwt`), `JWTSubject`, 4 endpoint wajib (`register`, `login`, `me`, `logout`) |
| **Middleware & Proteksi Route** | **10%** | • `routes/api.php`<br>• `bootstrap/app.php` | Pemisahan Public vs `auth:api` group + handler JSON `401 Unauthenticated.` |
| **Otorisasi Role (RBAC)** | **10%** | • `database/migrations/2026_12_10_000001_add_role_to_users_table.php`<br>• `database/seeders/CreatorSeeder.php`<br>• `app/Http/Middleware/CheckRole.php`<br>• `bootstrap/app.php` (alias `'role'`) | Default `'user'`, `'role'` tidak di `$fillable` / `register()`, `CreatorSeeder`, penolakan **`403 Forbidden`** |
| **Creator Studio** | **10%** | • `app/Http/Controllers/Api/CreatorStudioController.php`<br>• `routes/api.php` (`middleware('role:creator')` prefix `creator`) | CRUD penuh `/api/creator/media` khusus role `creator` |
| **File Upload** | **5%** | • `database/migrations/2026_12_10_000002_add_file_path_to_media_table.php`<br>• `app/Services/MediaStorageService.php`<br>• `app/Http/Requests/Media/StoreMediaRequest.php`<br>• `app/Http/Resources/MediaResource.php` | Validasi gambar (`jpg,jpeg,png,webp` maks `10MB`), simpan disk `public/media`, return `file_path` & `file_url` |
| **CORS** *(Ketentuan)* | — | • `config/cors.php` | Konfigurasi CORS hasil `config:publish cors` |

---

## 3. Cheat Sheet Uji Postman (Secukupnya — Bobot 5%)

Base URL: `http://127.0.0.1:8000/api` | Header wajib semua request: `Accept: application/json`

### A. Alur Autentikasi & Middleware (`401` vs `200`)
1. **Register (`POST /api/auth/register`) — Auth: `No Auth`**  
   Body (`raw -> JSON`):
   ```json
   {
       "name": "User Baru",
       "email": "userbaru@flipplay.test",
       "password": "password123"
   }
   ```
   $\rightarrow$ **`201 Created`** (`role` otomatis `'user'`, meskipun mencoba kirim `"role": "creator"` tetap jadi `'user'`).

2. **Cek Protected Route Tanpa Token (`GET /api/auth/me`) — Auth: `No Auth`**  
   Body: `none` $\rightarrow$ **`401 Unauthorized`** (`{"message": "Unauthenticated."}`).

3. **Login sebagai User Biasa (`POST /api/auth/login`) — Auth: `No Auth`**  
   Body (`raw -> JSON`):
   ```json
   {
       "email": "alice@flipplay.test",
       "password": "password"
   }
   ```
   $\rightarrow$ **`200 OK`** + dapat **`token` User**.

4. **Akses Profil User (`GET /api/auth/me`) — Auth: `Bearer Token` (`token` User)**  
   $\rightarrow$ **`200 OK`** (tampil profil Alice dengan `"role": "user"`).

### B. Alur RBAC, Creator Studio & File Upload (`403` vs `201/200`)
5. **User Biasa Mencoba Akses Creator Studio (`GET /api/creator/media`) — Auth: `Bearer Token` (`token` User)**  
   $\rightarrow$ **`403 Forbidden`** (`{"message": "Forbidden"}`). *(Bukti RBAC menolak role `user`!).*

6. **Login sebagai Creator (`POST /api/auth/login`) — Auth: `No Auth`**  
   Body (`raw -> JSON`):
   ```json
   {
       "email": "creator@flipplay.test",
       "password": "password"
   }
   ```
   $\rightarrow$ **`200 OK`** + dapat **`token` Creator**.

7. **Creator Upload Konten + Gambar (`POST /api/creator/media`) — Auth: `Bearer Token` (`token` Creator)**  
   Body (`form-data`):
   * `title` (`Text`): `Inception`
   * `type` (`Text`): `movie`
   * `genre` (`Text`): `Sci-Fi, Action`
   * `rating` (`Text`): `8.8`
   * `release_year` (`Text`): `2010`
   * `duration_minutes` (`Text`): `148`
   * `director` (`Text`): `Christopher Nolan`
   * `file_path` (`File`): pilih gambar `.jpg` / `.png`  
   $\rightarrow$ **`201 Created`** (dapat `id: 5`, `file_path`, dan `file_url` — klik `file_url` untuk buka gambar di browser!).

8. **Creator Update Konten (`POST /api/creator/media/5`) — Auth: `Bearer Token` (`token` Creator)**  
   Body (`form-data`): `_method` (`Text`: `PATCH`), `rating` (`Text`: `9.0`), `file_path` (`File`: gambar baru)  
   $\rightarrow$ **`200 OK`** (file lama otomatis terhapus, diganti file baru).

9. **Creator Hapus Konten (`DELETE /api/creator/media/5`) — Auth: `Bearer Token` (`token` Creator)**  
   $\rightarrow$ **`200 OK`** (konten & file terhapus).

### C. Alur Publik, Koleksi User, Validasi & Logout
10. **Public Catalog (`GET /api/media?search=Frieren`) — Auth: `No Auth`** $\rightarrow$ **`200 OK`**.
11. **Koleksi User (`POST /api/users/2/collection`) — Auth: `Bearer Token` (`token` User)**  
    Body (`raw -> JSON`): `{"media_id": 3}` $\rightarrow$ **`201 Created`** (klik Send **2x** untuk membuktikan gagal **`409 Conflict`**).
12. **Failure Upload Validasi (`POST /api/creator/media`) — Auth: `Bearer Token` (`token` Creator)**  
    Upload file bukan gambar (misal `.txt`/`.pdf`) atau judul kosong $\rightarrow$ **`422 Unprocessable Entity`**.
13. **Logout (`POST /api/auth/logout`) — Auth: `Bearer Token`** $\rightarrow$ **`200 OK`**, lalu hit ulang `GET /api/auth/me` pakai token yang sama $\rightarrow$ **`401 Unauthorized`**.

---

## 4. Bank Soal & Jawaban Pemahaman Aslab (**Bobot Terbesar: 30%!**)

| Pertanyaan Aslab | Jawaban Tajam & Tepat Sasaran |
| :--- | :--- |
| **1. Apa beda Autentikasi dan Otorisasi, serta beda `401` dan `403`?** | **Autentikasi (`401 Unauthorized`)** menjawab *"Siapa kamu?"* — dicek oleh middleware `auth:api` (token tidak ada, invalid, atau sudah logout). **Otorisasi (`403 Forbidden`)** menjawab *"Apa yang boleh kamu lakukan?"* — user sudah berhasil login, tapi ditolak oleh middleware `role:creator` karena hak aksesnya bukan `creator`. |
| **2. Kenapa urutan `middleware(['auth:api', 'role:creator'])` tidak boleh terbalik?** | Karena middleware dieksekusi berurutan. `auth:api` harus memverifikasi token JWT dan mengisi `auth('api')->user()` terlebih dahulu. Jika `role:creator` dijalankan duluan, `auth('api')->user()` masih `null` sehingga pengecekan role gagal. |
| **3. Kenapa `role` tidak boleh dikirim di `/api/auth/register` dan tidak dimasukkan ke `$fillable` `User`?** | Untuk mencegah celah keamanan *Privilege Escalation / Mass Assignment*. Jika `role` masuk `$fillable` dan dibaca dari request `register`, siapa pun bisa mengirim `"role": "creator"` dan langsung mendapat akses Creator Studio. Karena itu default DB adalah `'user'`, dan akun `creator` hanya dibuat via `CreatorSeeder`. |
| **4. Bagaimana cara kerja JWT (`Header.Payload.Signature`) & kenapa token yang sudah `logout` tidak bisa dipakai lagi?** | JWT bersifat *stateless* dan dikirim via header `Authorization: Bearer <token>`. Saat `logout()`, `tymon/jwt-auth` memasukkan ID token (`jti`) ke dalam **blacklist** (cache/storage) sehingga ketika token lama dipakai lagi, middleware `auth:api` menolaknya dengan `401`. |
| **5. Kenapa file upload disimpan di `storage/app/public`, bukan langsung di `public/`, dan apa fungsi `storage:link`?** | Agar file tersimpan aman di dalam folder storage Laravel (`storage/app/public/media`) dan tidak menumpuk di root publik. Perintah `php artisan storage:link` membuat *symbolic link* dari `public/storage` ke `storage/app/public`, sehingga file bisa diakses lewat URL publik (`asset('storage/...')`). |
| **6. Kenapa pakai `MediaStorageService` terpisah untuk file upload?** | Menerapkan prinsip *Single Responsibility & DRY (Clean Code)*: logika simpan, ganti file lama saat `PATCH`, dan hapus file saat `DELETE` dipusatkan di satu service (`app/Services/MediaStorageService.php`), sehingga Controller tetap tipis dan mudah dirawat. |
| **7. Apa fungsi `config/cors.php`?** | Mengatur origin frontend mana saja (misal `http://localhost:5173`), HTTP method, dan header (`Authorization`) yang diizinkan browser untuk memanggil REST API Laravel lintas origin (*Cross-Origin Resource Sharing*). |
