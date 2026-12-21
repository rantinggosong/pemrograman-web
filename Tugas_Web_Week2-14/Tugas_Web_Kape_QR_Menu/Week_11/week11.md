# Panduan Praktik & Demo Week 11 — JWT Authentication with Laravel

Panduan ini disusun dengan bahasa sederhana dan langkah demi langkah (**harus buka file apa, bagian mana yang dijelaskan, dan harus klik apa di Postman**) untuk mempraktikkan sekaligus mendemokan **Week 11 (JWT Authentication)** beserta fondasi **RESTful API Week 10** pada proyek **Kape QR Menu**.

---

## 0. Persiapan Sebelum Mulai (Wajib Dijalankan)

1. **Nyalakan Database MySQL**
   - Buka **Laragon** (atau XAMPP Control Panel) lalu pastikan **MySQL** sudah menyala (*Start*).
2. **Jalankan Server Laravel**
   - Buka Terminal di VS Code (<kbd>Ctrl</kbd> + <kbd>`</kbd>), masuk ke folder `laravel`, lalu jalankan:
     ```powershell
     cd laravel
     php artisan serve
     ```
   - Pastikan muncul alamat server: `http://127.0.0.1:8000`. *(Jangan tutup terminal ini selama demo berlangsung).*
3. **Siapkan Akun Login Demo**
   - Email: `admin@cafe.com`
   - Password: `password`
4. **Siapkan Postman**
   - Buka aplikasi **Postman**.
   - **Cara Cepat:** Klik tombol **Import** di kiri atas Postman → pilih berkas `laravel/postman_collection.json`. Semua skenario testing sudah tersedia otomatis di sana!
   - *(Atau Anda bisa buat request manual mengikuti langkah di Task 01–03 di bawah).*

---

## Konsep Singkat (Kalau Ditanya Saat Presentasi)

Bayangkan API kita seperti **kafe VIP**:
- **Week 10 (REST API Biasa):** Semua orang bebas masuk dan melihat/mengubah daftar menu tanpa diperiksa.
- **Week 11 (JWT Authentication):** Sebelum boleh mengakses data menu, pengunjung harus **login dulu** di kasir (`POST /api/login`). Jika email & password cocok, kasir memberi **tiket masuk (JWT Token)**. Setiap kali ingin mengakses `/api/menus`, pengunjung wajib menunjukkan tiket tersebut di header `Authorization: Bearer <token>` kepada **satpam (JWT Middleware)**.

---

## Task 01: Implementasi JWT Login (`POST /api/login`)

Pada tahap ini kita menjelaskan bagaimana user melakukan login dan mendapatkan token JWT.

### A. File yang Harus Dibuka di VS Code (Berurutan)

1. **Buka `laravel/database/migrations/2026_11_25_000001_create_users_table.php` & `laravel/app/Models/User.php`**
   - **Yang perlu dijelaskan:** Ini adalah tempat menyimpan data akun yang boleh login (`name`, `email`, `password`). Di `User.php`, kolom `password` disembunyikan (`$hidden`) agar tidak ikut bocor saat data user dikirim dalam format JSON, dan otomatis di-hash (`'password' => 'hashed'`).
2. **Buka `laravel/database/seeders/UserSeeder.php`**
   - **Yang perlu dijelaskan:** File ini membuatkan 1 akun admin default (`admin@cafe.com` / `password`) saat `php artisan migrate:fresh --seed` dijalankan.
3. **Buka `laravel/app/Services/JwtService.php`**
   - **Yang perlu dijelaskan:** File ini bertugas sebagai **"mesin pencetak dan pemeriksa token JWT"**.
   - Lihat method `generateToken()`: Token dibuat menggunakan algoritma **`HS256`**, berisi info user (`sub`, `userId`, `email`), waktu dibuat (`iat`), dan masa berlaku (`exp`, default 3600 detik / 1 jam), lalu ditandatangani menggunakan `JWT_SECRET`.
   - Lihat method `verifyToken()`: Memastikan tanda tangan token asli dan belum kedaluwarsa.
4. **Buka `laravel/app/Http/Controllers/Api/AuthController.php`**
   - **Yang perlu dijelaskan:** Lihat method `login(Request $request)`:
     1. Memvalidasi input `email` dan `password` wajib diisi.
     2. Mencari user di database berdasarkan `email`.
     3. Memeriksa kecocokan password menggunakan `Hash::check(...)`.
     4. Jika salah → ditolak dengan status **`401 Unauthorized`** (`"Email atau password salah."`).
     5. Jika benar → panggil `$this->jwtService->generateToken($user)` lalu kirim response JSON **`200 OK`** berisi `access_token`, `token_type: "bearer"`, dan data `user`.
5. **Buka `laravel/routes/api.php`**
   - **Yang perlu dijelaskan:** Lihat baris `Route::post('/login', [AuthController::class, 'login']);`. Route ini sengaja diletakkan di **luar** middleware supaya semua orang bisa mengakses halaman login untuk mendapatkan token.

### B. Praktik / Uji Task 01 di Postman

1. Buat Request baru di Postman:
   - Method: **`POST`**
   - URL: `http://127.0.0.1:8000/api/login`
   - Klik tab **Headers** → tambahkan `Accept` = `application/json`
   - Klik tab **Body** → pilih **raw** → ubah tipe menjadi **JSON**
2. **Skenario 1 — Login Sukses:**
   Isi body JSON:
   ```json
   {
       "email": "admin@cafe.com",
       "password": "password"
   }
   ```
   Klik **Send** → Hasilnya **`200 OK`** dan Anda mendapatkan `access_token` panjang (`eyJ...`).
3. **Skenario 2 — Password Salah:**
   Ubah `"password": "salah"` lalu klik **Send** → Hasilnya **`401 Unauthorized`** (`"Email atau password salah."`).
4. **Skenario 3 — Email Tidak Terdaftar:**
   Ubah `"email": "tidakada@cafe.com"` lalu klik **Send** → Hasilnya **`401 Unauthorized`** (`"Email atau password salah."`).

---

## Task 02: Melindungi API dengan JWT Middleware (*Protected Route*)

Pada tahap ini kita menjelaskan bagaimana "satpam" JWT menjaga endpoint REST API CRUD dari Week 10 (`/api/menus`).

### A. File yang Harus Dibuka di VS Code (Berurutan)

1. **Buka `laravel/app/Http/Middleware/JwtMiddleware.php`**
   - **Yang perlu dijelaskan:** Ini adalah **"satpam"** yang mencegat setiap request sebelum masuk ke Controller API.
   - Alurnya pada method `handle()`:
     1. Mengambil token dari header dengan `$request->bearerToken()`.
     2. **Jika token kosong (tidak dikirim):** langsung tolak dengan **`401`** dan JSON `{"message": "Unauthenticated."}`.
     3. **Jika token ada:** diverifikasi dengan `$this->jwtService->verifyToken($token)`.
     4. **Jika token palsu / rusak / expired / user tidak ada:** ditangkap oleh `catch (Throwable)` lalu ditolak dengan **`401`** dan JSON `{"message": "Token is invalid."}`.
     5. **Jika token valid:** data user dipasang ke `$request`, lalu request diizinkan lanjut (`return $next($request);`) ke Controller.
2. **Buka `laravel/bootstrap/app.php`**
   - **Yang perlu dijelaskan:**
     - Pada `withRouting(...)`, kita mendaftarkan `api: __DIR__.'/../routes/api.php'` agar seluruh route API aktif dengan prefix `/api`.
     - Pada `withMiddleware(...)`, kita mendaftarkan nama panggilan **`'jwt.auth' => JwtMiddleware::class`**.
     - Pada `withExceptions(...)`, `shouldRenderJsonWhen` memastikan error validasi/server di `/api/*` selalu membalas dalam format **JSON**, bukan HTML.
3. **Buka `laravel/routes/api.php`**
   - **Yang perlu dijelaskan:** Lihat blok `Route::middleware('jwt.auth')->group(...)`.
   - Semua endpoint di dalam blok ini otomatis terkunci dan wajib membawa token JWT:
     - `GET /api/me` (cek profil user dari token)
     - `GET /api/categories` (daftar kategori)
     - `Route::apiResource('menus', MenuApiController::class)` (otomatis membuat 5 route CRUD: `GET`, `POST`, `GET /{id}`, `PUT/PATCH /{id}`, `DELETE /{id}`).
4. **Buka `laravel/app/Http/Controllers/Api/MenuApiController.php`**
   - **Yang perlu dijelaskan:** Ini adalah implementasi **RESTful API & Validation (Week 10)** yang dijaga oleh middleware Week 11:
     - `index()` → mengambil daftar menu + relasi `category` (`200 OK`).
     - `store()` → memvalidasi input `$request->validate([...])` (jika kosong otomatis `422`), lalu menyimpan menu baru (`201 Created`).
     - `show($id)` → mencari 1 menu (`200 OK`, atau `404 Not Found` jika tidak ada).
     - `update($request, $id)` → validasi & ubah data (`200 OK`, atau `404` / `422`).
     - `destroy($id)` → hapus data (`200 OK`, atau `404`).

---

## Task 03: Testing & Demo Lengkap di Postman

Ini adalah urutan demo paling rapi yang bisa langsung Anda tampilkan saat presentasi (sesuai alur 5 langkah di Slide 15 & 16 PPT Week 11, ditambah uji CRUD Week 10).

### Langkah 1: Login & Salin Token
1. Jalankan `POST http://127.0.0.1:8000/api/login` dengan body:
   ```json
   {
       "email": "admin@cafe.com",
       "password": "password"
   }
   ```
2. Pastikan status **`200 OK`**.
3. **Copy** seluruh teks nilai `access_token` (tanpa tanda kutip).
   *(Jika Anda pakai `laravel/postman_collection.json`, token otomatis tersimpan ke variabel `{{access_token}}`!).*

### Langkah 2: Uji Akses Tanpa Token (Harus Ditolak `401`)
1. Buat request **`GET`** ke `http://127.0.0.1:8000/api/menus`.
2. Di tab **Authorization**, pilih **No Auth** (dan pastikan di tab **Headers** tidak ada `Authorization`).
3. Klik **Send**.
4. **Hasil yang diharapkan:** Status **`401 Unauthorized`** dengan pesan:
   ```json
   {
       "message": "Unauthenticated."
   }
   ```

### Langkah 3: Uji Akses dengan Token Palsu/Invalid (Harus Ditolak `401`)
1. Masih di request **`GET`** `http://127.0.0.1:8000/api/menus`.
2. Buka tab **Authorization** → pilih **Bearer Token** → isi kolom Token dengan kata sembarang, misalnya: `invalidtoken`.
   *(Atau di tab **Headers**, isi Key: `Authorization`, Value: `Bearer invalidtoken`).*
3. Klik **Send**.
4. **Hasil yang diharapkan:** Status **`401 Unauthorized`** dengan pesan:
   ```json
   {
       "message": "Token is invalid."
   }
   ```

### Langkah 4: Uji Akses dengan Token Valid (Harus Berhasil `200 OK`)
1. Masih di request **`GET`** `http://127.0.0.1:8000/api/menus`.
2. Di tab **Authorization** → **Bearer Token** → tempel (**Paste**) `access_token` asli yang Anda copy pada Langkah 1.
3. Klik **Send**.
4. **Hasil yang diharapkan:** Status **`200 OK`** dan muncul JSON daftar 30 menu kafe (`"data": [ ... ]`).

### Langkah 5: Demo Tambahan — Uji CRUD & Validasi (Week 10 di Balik JWT)
Dengan tetap memakai **Bearer Token valid**, Anda juga bisa mendemokan bahwa API CRUD berjalan penuh dan terhubung ke halaman Web:

1. **Tambah Menu Baru (`POST /api/menus`):**
   - Body JSON:
     ```json
     {
         "category_id": 1,
         "nama": "Matcha Latte Spesial",
         "harga": 32000,
         "status": "Promo",
         "deskripsi": "Perpaduan matcha Jepang premium dengan susu segar."
     }
     ```
   - Hasil: **`201 Created`** (catat `id` baru yang muncul, misal `31`).
   - *Bukti terintegrasi:* Refresh browser di `http://127.0.0.1:8000/`, menu **Matcha Latte Spesial** langsung muncul di halaman web!
2. **Uji Validasi Error (`POST /api/menus` Data Kosong):**
   - Kirim `{"category_id": "", "nama": "", "harga": ""}` → Hasil: **`422 Unprocessable Content`** berisi detail pesan error validasi.
3. **Lihat Detail 1 Menu (`GET /api/menus/31`):**
   - Hasil: **`200 OK`** (jika dicoba `/api/menus/99999` → **`404 Not Found`**).
4. **Ubah Menu (`PUT /api/menus/31`):**
   - Body JSON: `{"category_id": 1, "nama": "Matcha Updated", "harga": 35000}` → Hasil: **`200 OK`**.
5. **Hapus Menu (`DELETE /api/menus/31`):**
   - Hasil: **`200 OK`** (`"Menu berhasil dihapus."`).

---

## Ringkasan Tanya-Jawab Review (Slide 17 PPT)

Jika dosen bertanya konsep di akhir demo, berikut jawaban singkat yang mudah diingat:

1. **Apa itu Authentication?** Proses memastikan identitas pengguna (*siapa kamu?*) sebelum boleh mengakses data/fitur tertentu.
2. **Apa perbedaan Session dan Token?** Session menyimpan data login di server (butuh memori server), sedangkan Token (JWT) menyimpan informasi login yang sudah ditandatangani di sisi client sehingga server tidak perlu menyimpan sesi (*stateless*).
3. **Apa itu JWT?** *JSON Web Token*, yaitu token berbentuk string terenkripsi tanda tangan yang terdiri dari 3 bagian: **Header**, **Payload**, dan **Signature**.
4. **Mengapa JWT digunakan pada REST API?** Karena REST API bersifat *stateless* dan bisa diakses oleh banyak jenis client (web, mobile Android/iOS, Postman) tanpa bergantung pada cookie session browser.
5. **Dari mana JWT diperoleh?** Dari endpoint login (`POST /api/login`) setelah email dan password berhasil diverifikasi ke database.
6. **Bagaimana client mengirim JWT?** Melalui HTTP Header dengan format `Authorization: Bearer <token>`.
7. **Apa fungsi Middleware (`JwtMiddleware`)?** Sebagai penyaring/satpam sebelum request masuk ke Controller untuk memeriksa ada tidaknya token serta keabsahannya.
8. **Apa yang terjadi jika token tidak valid atau tidak dikirim?** Middleware langsung menghentikan request dan membalas status **`401 Unauthorized`**.
9. **Apa hubungan JWT dengan Protected Route?** Protected route adalah daftar URL API (`/api/menus`, `/api/me`) yang dipasangi `JwtMiddleware` sehingga tidak bisa diakses secara bebas tanpa JWT yang sah.
10. **Bagaimana alur login sampai API dapat diakses?** Client kirim email & password ke `POST /api/login` → `AuthController` cek ke tabel `users` → `JwtService` buat JWT → Client kirim JWT di header `Authorization: Bearer` ke `GET /api/menus` → `JwtMiddleware` verifikasi token → `MenuApiController` ambil data lewat Model `Menu` → Server kirim JSON `200 OK`.
