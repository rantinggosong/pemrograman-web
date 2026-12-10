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

- **Base URL:** `http://127.0.0.1:8000/api`
- **Header Wajib (semua request):** `Accept: application/json`

---

### A. Alur Autentikasi & Middleware (`401` vs `200`)

#### 1. Register User Baru
- **Method & URL:** `POST` `http://127.0.0.1:8000/api/auth/register`
- **Auth:** `No Auth`
- **Body (`raw` -> `JSON`):**
  ```json
  {
      "name": "User Baru",
      "email": "userbaru@flipplay.test",
      "password": "password123"
  }
  ```
- **Expected Response:** **`201 Created`** (`role` otomatis `'user'`, meskipun mencoba kirim `"role": "creator"` tetap menjadi `'user'`).

#### 2. Cek Protected Route Tanpa Token
- **Method & URL:** `GET` `http://127.0.0.1:8000/api/auth/me`
- **Auth:** `No Auth`
- **Body:** `none`
- **Expected Response:** **`401 Unauthorized`** (`{"message": "Unauthenticated."}`).

#### 3. Login sebagai User Biasa
- **Method & URL:** `POST` `http://127.0.0.1:8000/api/auth/login`
- **Auth:** `No Auth`
- **Body (`raw` -> `JSON`):**
  ```json
  {
      "email": "alice@flipplay.test",
      "password": "password"
  }
  ```
- **Expected Response:** **`200 OK`** + mendapatkan **`token` User**.

#### 4. Akses Profil User
- **Method & URL:** `GET` `http://127.0.0.1:8000/api/auth/me`
- **Auth:** `Bearer Token` (`token` User)
- **Body:** `none`
- **Expected Response:** **`200 OK`** (menampilkan profil Alice dengan `"role": "user"`).

---

### B. Alur RBAC, Creator Studio & File Upload (`403` vs `201/200`)

#### 5. User Biasa Mencoba Akses Creator Studio
- **Method & URL:** `GET` `http://127.0.0.1:8000/api/creator/media`
- **Auth:** `Bearer Token` (`token` User)
- **Body:** `none`
- **Expected Response:** **`403 Forbidden`** (`{"message": "Forbidden"}`) *(bukti RBAC menolak role `user`)*.

#### 6. Login sebagai Creator
- **Method & URL:** `POST` `http://127.0.0.1:8000/api/auth/login`
- **Auth:** `No Auth`
- **Body (`raw` -> `JSON`):**
  ```json
  {
      "email": "creator@flipplay.test",
      "password": "password"
  }
  ```
- **Expected Response:** **`200 OK`** + mendapatkan **`token` Creator**.

#### 7. Creator Upload Konten + Gambar
- **Method & URL:** `POST` `http://127.0.0.1:8000/api/creator/media`
- **Auth:** `Bearer Token` (`token` Creator)
- **Body (`form-data`):**

  | Key | Type | Value |
  | :--- | :--- | :--- |
  | `title` | `Text` | `Inception` |
  | `type` | `Text` | `movie` |
  | `genre` | `Text` | `Sci-Fi, Action` |
  | `rating` | `Text` | `8.8` |
  | `release_year` | `Text` | `2010` |
  | `duration_minutes` | `Text` | `148` |
  | `director` | `Text` | `Christopher Nolan` |
  | `file_path` | `File` | Pilih file gambar (`.jpg` / `.png` / `.webp`) |

- **Expected Response:** **`201 Created`** (mendapatkan `id: 5`, `file_path`, dan `file_url` — klik `file_url` untuk membuka gambar di browser).

#### 8. Creator Update Konten + Ganti Gambar
- **Method & URL:** `POST` `http://127.0.0.1:8000/api/creator/media/5`
- **Auth:** `Bearer Token` (`token` Creator)
- **Body (`form-data`):**

  | Key | Type | Value |
  | :--- | :--- | :--- |
  | `_method` | `Text` | `PATCH` |
  | `rating` | `Text` | `9.0` |
  | `file_path` | `File` | Pilih file gambar baru |

- **Expected Response:** **`200 OK`** (file gambar lama otomatis terhapus dan diganti file baru).

#### 9. Creator Hapus Konten
- **Method & URL:** `DELETE` `http://127.0.0.1:8000/api/creator/media/5`
- **Auth:** `Bearer Token` (`token` Creator)
- **Body:** `none`
- **Expected Response:** **`200 OK`** (konten dan file gambar terhapus).

---

### C. Alur Publik, Koleksi User, Validasi & Logout

#### 10. Public Catalog (Pencarian Media)
- **Method & URL:** `GET` `http://127.0.0.1:8000/api/media?search=Frieren`
- **Auth:** `No Auth`
- **Body:** `none`
- **Expected Response:** **`200 OK`** (menampilkan daftar media sesuai kata kunci).

#### 11. Tambah ke Koleksi User & Uji Duplikat (`409`)
- **Method & URL:** `POST` `http://127.0.0.1:8000/api/users/2/collection`
- **Auth:** `Bearer Token` (`token` User)
- **Body (`raw` -> `JSON`):**
  ```json
  {
      "media_id": 3
  }
  ```
- **Expected Response:**
  - Send ke-1 -> **`201 Created`** (media berhasil masuk koleksi).
  - Send ke-2 -> **`409 Conflict`** (gagal karena media sudah ada di koleksi).

#### 12. Failure Upload Validasi (`422`)
- **Method & URL:** `POST` `http://127.0.0.1:8000/api/creator/media`
- **Auth:** `Bearer Token` (`token` Creator)
- **Body (`form-data`):**

  | Key | Type | Value |
  | :--- | :--- | :--- |
  | `title` | `Text` | *(kosongkan)* atau isi valid lalu upload file non-gambar |
  | `file_path` | `File` | Pilih file non-gambar (`.txt` / `.pdf`) |

- **Expected Response:** **`422 Unprocessable Entity`** (validasi menolak input/file tidak valid).

#### 13. Logout & Verifikasi Blacklist Token (`401`)
1. **Logout:**
   - **Method & URL:** `POST` `http://127.0.0.1:8000/api/auth/logout`
   - **Auth:** `Bearer Token`
   - **Body:** `none`
   - **Expected Response:** **`200 OK`**
2. **Hit Ulang dengan Token Lama:**
   - **Method & URL:** `GET` `http://127.0.0.1:8000/api/auth/me`
   - **Auth:** `Bearer Token` (token yang sama sebelum logout)
   - **Body:** `none`
   - **Expected Response:** **`401 Unauthorized`** (token sudah masuk blacklist).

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
