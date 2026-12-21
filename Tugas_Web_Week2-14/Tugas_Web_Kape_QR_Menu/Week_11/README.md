# Week 11 — JWT Authentication

**Tema:** Kape QR Menu

**Yang dikerjakan:** Login menghasilkan token; route menu dilindungi middleware.

**File yang dibuka saat presentasi:**
- `laravel/app/Http/Controllers/Api/AuthController.php`
- `laravel/app/Services/JwtService.php`
- `laravel/app/Http/Middleware/JwtMiddleware.php`
- `laravel/routes/api.php`
- `week11.md` (panduan demo)

**Kalimat penjelasan:** “Hanya pengguna yang sudah login dan membawa token yang bisa mengakses API menu.”

> Catatan: kode REST API (Week 10) dan JWT (Week 11) disimpan dalam satu commit, jadi isi Laravel Week_10 dan Week_11 sama. Di versi ini route API sudah dilindungi JWT, sehingga perlu login dulu untuk mencobanya.
