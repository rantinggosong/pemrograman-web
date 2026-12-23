# Laporan Lengkap Perkembangan Project `Tugas_Web_Kape_QR_Menu` (Week 2 – Week 14)

Dokumen ini disusun secara terstruktur dan lengkap 1:1 berdasarkan **bagian Task pada seluruh materi PPT/HTML setiap pekan** (`ppt instruksi setiap pekan.zip`) serta **implementasi aktual pada repositori `Tugas_Web_Week2-14/Tugas_Web_Kape_QR_Menu`**. Dokumen ini dirancang agar AI/LLM maupun developer dapat memahami perjalanan project dari nol (HTML/CSS statis) hingga full-stack Laravel REST API + JWT + File Upload + CORS + SEO Optimization.

> **Catatan Pemetaan Domain:** Materi PPT menggunakan studi kasus **PresidentKu** (entitas `Program`: `nama`/`name`, `deskripsi`/`description`, `image`), sedangkan implementasi project ini adalah **Kape QR Menu** (`Menu`, `Category`, dan `Program` untuk integrasi Week 12–14). Seluruh konsep teknis, struktur arsitektur, dan checklist Task pada setiap pekan diterapkan 1:1.

---

## Ringkasan Audit & Status Per Pekan

| Pekan | Topik Utama | Status Awal | Tindakan Audit |
| :--- | :--- | :--- | :--- |
| **Week 2** | Semantic HTML, CSS Layout & Responsive | Belum pakai tag semantic (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) | **Diperbaiki 1:1** (`Week_2/frontend/index.html` & `styles.css`) |
| **Week 3** | JavaScript DOM, Event & Interaksi | Sudah 100% sesuai Task 01–03 | **Skip** (sudah lengkap) |
| **Week 4** | Fetch API, Render JSON & API State | Sudah 100% sesuai Task 01–03 | **Skip** (sudah lengkap) |
| **Week 5** | PHP Server-Side, Array, Loop & Conditional | Sudah 100% sesuai Task 01–03 | **Skip** (sudah lengkap) |
| **Week 6** | PHP OOP (Class, Object, Property & Method) | Sudah 100% sesuai Task 01–03 | **Skip** (sudah lengkap) |
| **Week 7** | PHP MVC Manual (`Model`, `View`, `Controller`) | Sudah 100% sesuai Task 01–03 | **Skip** (sudah lengkap) |
| **Week 9** | Laravel Migration, Eloquent Model & CRUD | Baru ada Read (`index`); Create/Edit/Delete belum ada | **Diperbaiki 1:1** (ditambah `create`, `store`, `edit`, `update`, `destroy` di `Week_9/laravel`) |
| **Week 10** | Controller, Request Validation & RESTful API | Sudah 100% sesuai Task 01–03 | **Skip** (sudah lengkap) |
| **Week 11** | JWT Authentication & Protected API Middleware | Sudah 100% sesuai Task 01–03 | **Skip** (sudah lengkap) |
| **Week 12** | File Storage, File Upload & Image Validation | Sudah 100% sesuai Task 01–04 | **Skip** (sudah lengkap) |
| **Week 13** | CORS Configuration & Frontend–API Integration | Sudah 100% sesuai Task 01–03 | **Skip** (sudah lengkap) |
| **Week 14** | SEO & Frontend Performance Optimization | `frontend/` lengkap; `laravel/` belum punya meta description, canonical & `sitemap.xml` | **Diperbaiki 1:1** (`layouts/app.blade.php`, `public/robots.txt`, `public/sitemap.xml`) |

---

## Week 2 — HTML Structure, Style & Responsive

### 1. Instruksi Task (dari `week 2.jpeg`)
- **Task 01 — Build the HTML Structure**: Mengubah rancangan halaman menjadi struktur HTML semantic (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
- **Task 02 — Style & Responsive**: Mengatur tampilan, layout, dan responsivitas pada desktop dan mobile menggunakan CSS tanpa horizontal overflow, dengan warna, typography, dan spacing yang konsisten.
- **Task 03 — Refine the Interface**: Memastikan checklist terpenuhi (Semantic HTML, struktur halaman jelas, CSS diterapkan, layout rapi, responsive, tidak ada horizontal overflow).

### 2. Status Audit & Perbaikan
- Awalnya `Week_2/frontend/index.html` masih memakai `<div class="main-content">`, `<div class="category-filter">`, `<div class="carousel-container">` tanpa `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, dan `<footer>`.
- **Perbaikan yang dilakukan**: Mengubah struktur ke semantic HTML penuh di `Week_2/frontend/index.html` dan menyesuaikan selector di `Week_2/frontend/styles.css` (`.page-header > h1`, `.page-header > p`, `.menu-controls`, `.site-footer`).

### 3. Potongan Kode Lengkap (`Week_2/frontend/index.html`)
```html
<body>
    <div class="app-container">
        <main class="main-content">
            <header class="page-header">
                <h1>menu</h1>
                <p>pesan langsung dari meja kamu</p>
            </header>

            <section class="menu-controls" aria-label="Pencarian dan Filter Menu">
                <search>
                    <input type="text" placeholder="Cari makanan, minuman, atau snack">
                </search>
                
                <nav class="category-filter" aria-label="Kategori Menu">
                    <span class="filter-item active">All</span>
                    <span class="filter-item">Makanan</span>
                    <span class="filter-item">Minuman</span>
                    <span class="filter-item">Snack</span>
                </nav>
            </section>

            <section class="carousel-container" aria-label="Daftar Menu">
                <button class="carousel-nav prev-nav" aria-label="Menu sebelumnya">←</button>
                <div class="card-menu">
                    <article class="card-premium">
                        <div class="card-frame-header">
                            <div class="card-image-wrapper">
                                <img src="https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=80" alt="Kopi Cappuccino">
                            </div>
                        </div>
                        <div class="card-body">
                            <h2 class="item-title">Cappuccino</h2>
                            <button class="btn-order">Order Now</button>
                        </div>
                    </article>
                    <!-- ... item lainnya ... -->
                </div>
                <button class="carousel-nav next-nav" aria-label="Menu berikutnya">→</button>
            </section>

            <footer class="site-footer">
                <p>&copy; 2025 Kafe QR Menu. Pesan langsung dari meja kamu.</p>
            </footer>
        </main>
    </div>
</body>
```

---

## Week 3 — JavaScript DOM & User Event

### 1. Instruksi Task (dari `week 3.jpeg`)
- **Task 01 — Select & Change**: Menggunakan JavaScript selector (`getElementById`, `querySelectorAll`) untuk mengambil dan mengubah elemen DOM.
- **Task 02 — Handle User Event**: Menambahkan event listener interaksi pengguna (`click`, `keyup`, `input`, `resize`).
- **Task 03 — Build One Complete Interaction**: Membuat alur interaksi lengkap dari aksi user → event → proses JS → perubahan DOM tanpa merusak halaman.

### 2. Status Audit
- **Sudah 100% sesuai (Skip)**. `Week_3/frontend/script.js` mengimplementasikan rendering dinamis dari array `dataMenu`, filter kategori, pencarian `Enter`/real-time reset, tombol "Lihat Lebih Banyak / Lihat Lebih Sedikit", dan empty state.

### 3. Potongan Kode Lengkap (`Week_3/frontend/script.js`)
```javascript
const menuContainer = document.getElementById("menu-container");
const tombolNavigasi = document.getElementById("navigasi");
const tombolKategori = document.querySelectorAll('#filter-container button');
const inputPencarian = document.getElementById("input-pencarian");
const inputKosong = document.getElementById("empty-state");

function renderMenu() {
    let batasAwal = window.innerWidth >= 1024 ? 6 : 4;
    let dataSaringan = kategoriAktif === "All"
        ? dataMenu
        : dataMenu.filter(item => item.kategori === kategoriAktif);

    if (kataKunci !== "") {
        dataSaringan = dataSaringan.filter(item => item.nama.toLowerCase().includes(kataKunci.toLowerCase()));
    }

    let dataTampil = lacakUser ? dataSaringan : dataSaringan.slice(0, batasAwal);
    menuContainer.innerHTML = '';

    dataTampil.forEach(item => {
        menuContainer.insertAdjacentHTML('beforeend', `
            <div class="flex flex-col bg-white/30 border border-[#1A110A]/10 rounded-2xl overflow-hidden shadow-lg">
                <div class="bg-[#1A110A] p-2 md:p-4">
                    <div class="w-full aspect-square rounded-xl overflow-hidden shadow-inner">
                        <img src="${item.gambar}" alt="${item.nama}" class="w-full h-full object-cover">
                    </div>
                </div>
                <div class="flex flex-col items-center p-3 md:p-6 text-center">
                    <h3 class="font-serif text-base md:text-2xl font-bold text-[#1A110A] mb-3 md:mb-6">${item.nama}</h3>
                    <button class="w-full py-1.5 px-2 border border-[#1A110A]/30 text-[#1A110A] font-semibold rounded-lg">
                        Order Now (Rp ${item.harga})
                    </button>
                </div>
            </div>
        `);
    });
}

tombolKategori.forEach(tombol => {
    tombol.addEventListener('click', () => {
        kategoriAktif = tombol.dataset.kategori;
        updateGayaTombolAktif(tombol);
        lacakUser = false;
        renderMenu();
    });
});
```

---

## Week 4 — Connect to API & Handle API State

### 1. Instruksi Task (dari `week 4.jpeg`)
- **Task 01 — Connect to API**: Menghubungkan halaman dengan sumber data API menggunakan `fetch()`.
- **Task 02 — Display API Data**: Mengambil data JSON dari API dan merendernya ke DOM.
- **Task 03 — Handle API State**: Memberikan feedback UI saat **Loading** (`#loading-state`), **Success** (`#menu-container` / `#empty-state`), dan **Error** (`#error-state`).

### 2. Status Audit
- **Sudah 100% sesuai (Skip)**. `Week_4/frontend/script.js` mengambil data dari `../backend/menu.json` secara asynchronous dengan `async/await`, `try/catch`, serta mengelola `#loading-state` dan `#error-state`.

### 3. Potongan Kode Lengkap (`Week_4/frontend/script.js`)
```javascript
async function ambilDataMenu() {
    loadingState.classList.remove('hidden');
    loadingState.classList.add('flex');
    errorState.classList.add('hidden');
    errorState.classList.remove('flex');
    menuContainer.classList.add('hidden');
    tombolNavigasi.style.display = 'none';
    
    try {
        const response = await fetch('../backend/menu.json');
        if (!response.ok) {
            throw new Error("Gagal mengambil data");
        }
        
        dataMenu = await response.json();

        loadingState.classList.add('hidden');
        loadingState.classList.remove('flex');
        renderMenu();
    } catch (error) {
        console.error("Terjadi kesalahan:", error);
        loadingState.classList.add('hidden');
        loadingState.classList.remove('flex');
        errorState.classList.remove('hidden');
        errorState.classList.add('flex');
    }
}

ambilDataMenu();
```

---

## Week 5 — PHP Server-Side Processing

### 1. Instruksi Task (dari `week5.pptx` Slide 11–16)
- **Task 01 — Create PHP Page**: Membuat halaman `.php` yang diproses di server menggunakan variable dan menghasilkan output HTML terstruktur.
- **Task 02 — Process Data with PHP**: Memproses data menggunakan variable, array, conditional, loop, dan function.
- **Task 03 — Build Dynamic Server-Side Content**: Menghasilkan elemen HTML secara dinamis melalui loop PHP, bukan ditulis manual satu per satu.

### 2. Status Audit
- **Sudah 100% sesuai (Skip)**. `Week_5/backend/index.php` memanggil `data/data_menu.php` dan `helpers/functions.php` (`formatRupiah()`, `saringMenu()`, `hitungTotalMenu()`, `dapatkanDaftarKategori()`), lalu merender kartu menu menggunakan `foreach`.

### 3. Potongan Kode Lengkap (`Week_5/backend/helpers/functions.php` & `index.php`)
```php
// helpers/functions.php
function formatRupiah(int $nominal): string
{
    return "Rp " . number_format($nominal, 0, ',', '.');
}

function saringMenu(array $menu, string $kategori = 'All', string $kataKunci = ''): array
{
    $kataKunciBersih = trim(strtolower($kataKunci));

    return array_values(array_filter($menu, function ($item) use ($kategori, $kataKunciBersih) {
        $cocokKategori = ($kategori === 'All' || empty($kategori)) || (strtolower($item['kategori']) === strtolower($kategori));
        $cocokKataKunci = empty($kataKunciBersih) || str_contains(strtolower($item['nama']), $kataKunciBersih);

        return $cocokKategori && $cocokKataKunci;
    }));
}
```
```php
// index.php (rendering dinamis dengan foreach)
<?php foreach ($menuTampil as $item): ?>
    <div class="flex flex-col bg-white/30 border border-[#1A110A]/10 rounded-2xl overflow-hidden shadow-lg">
        <div class="bg-[#1A110A] p-2 md:p-4">
            <div class="w-full aspect-square rounded-xl overflow-hidden shadow-inner">
                <img src="<?= htmlspecialchars($item['gambar']); ?>" alt="<?= htmlspecialchars($item['nama']); ?>" class="w-full h-full object-cover">
            </div>
        </div>
        <div class="flex flex-col items-center p-3 md:p-6 text-center">
            <h3 class="font-serif text-base md:text-2xl font-bold text-[#1A110A] mb-3 md:mb-6"><?= htmlspecialchars($item['nama']); ?></h3>
            <button class="w-full py-1.5 px-2 border border-[#1A110A]/30 text-[#1A110A] font-semibold rounded-lg">
                Order Now (<?= formatRupiah($item['harga']); ?>)
            </button>
        </div>
    </div>
<?php endforeach; ?>
```

---

## Week 6 — PHP Object-Oriented Programming (OOP)

### 1. Instruksi Task (dari `week 6.jpeg`)
- **Task 01 — Create a Class**: Membuat class PHP yang merepresentasikan entitas data (`Menu`).
- **Task 02 — Add Properties & Methods**: Menambahkan property (`private`) dan method (getter, formatter, helper status, `getProfile()`).
- **Task 03 — Generate Dynamic Content with Object**: Menggunakan object PHP dan method-nya (`renderKartu()`) untuk menghasilkan konten HTML secara dinamis.

### 2. Status Audit
- **Sudah 100% sesuai (Skip)**. `Week_6/backend/classes/Menu.php` mendefinisikan class `Menu` lengkap dengan constructor, getter, `getHargaFormatted()`, `isBestSeller()`, `isPromo()`, `isHabis()`, `getProfile()`, dan `renderKartu()`.

### 3. Potongan Kode Lengkap (`Week_6/backend/classes/Menu.php` & `index.php`)
```php
// classes/Menu.php
class Menu
{
    private int $id;
    private string $nama;
    private string $gambar;
    private int $harga;
    private string $kategori;
    private string $status;

    public function __construct(int $id, string $nama, string $gambar, int $harga, string $kategori, string $status)
    {
        $this->id = $id;
        $this->nama = $nama;
        $this->gambar = $gambar;
        $this->harga = $harga;
        $this->kategori = $kategori;
        $this->status = $status;
    }

    public function getHargaFormatted(): string
    {
        return 'Rp ' . number_format($this->harga, 0, ',', '.');
    }

    public function isBestSeller(): bool { return strtolower($this->status) === 'best seller'; }
    public function isPromo(): bool { return strtolower($this->status) === 'promo'; }
    public function isHabis(): bool { return strtolower($this->status) === 'habis'; }

    public function renderKartu(): string
    {
        $nama = htmlspecialchars($this->nama);
        $gambar = htmlspecialchars($this->gambar);
        $harga = $this->getHargaFormatted();
        // ... badge & disabled state logic ...
        return <<<HTML
        <div class="flex flex-col bg-white/30 border border-[#1A110A]/10 rounded-2xl overflow-hidden shadow-lg">
            ...
            <h3 class="font-serif text-base md:text-2xl font-bold text-[#1A110A]">{$nama}</h3>
            ...
        </div>
        HTML;
    }
}
```
```php
// index.php
$objectMenu = array_map(function (array $item): Menu {
    return new Menu($item['id'], $item['nama'], $item['gambar'], $item['harga'], $item['kategori'], $item['status']);
}, $menuTampil);
```

---

## Week 7 — PHP MVC Manual

### 1. Instruksi Task (dari `week 7.jpeg`)
- **Task 01 — Design the MVC Structure**: Memisahkan struktur aplikasi menjadi folder `models/`, `views/`, dan `controllers/`.
- **Task 02 — Build the Controller**: Membuat Controller (`MenuController.php`) yang menerima request, memanggil Model, dan meneruskan data ke View.
- **Task 03 — Connect Model, Controller & View**: Menghubungkan `MenuModel` → `MenuController` → `views/menu/index.php` & `show.php` melalui entry point `index.php`.

### 2. Status Audit
- **Sudah 100% sesuai (Skip)**. Struktur folder MVC terpisah rapi dan alur request berjalan dari `index.php` → `MenuController` → `MenuModel` → `views/menu/`.

### 3. Potongan Kode Lengkap (`Week_7/backend/`)
```php
// index.php (Front Controller / Router)
require_once __DIR__ . '/controllers/MenuController.php';

$controller = new MenuController();
$action = $_GET['action'] ?? 'index';

if ($action === 'show') {
    $controller->show();
} else {
    $controller->index();
}
```
```php
// controllers/MenuController.php
class MenuController
{
    private MenuModel $model;

    public function __construct()
    {
        $this->model = new MenuModel();
    }

    public function index(): void
    {
        $kategoriAktif = $_GET['kategori'] ?? 'All';
        $kataKunci     = trim($_GET['q'] ?? '');

        $daftarMenu     = $this->model->ambilSemua($kategoriAktif, $kataKunci);
        $totalItem      = $this->model->hitungTotal($kategoriAktif, $kataKunci);
        $daftarKategori = $this->model->daftarKategori();

        require_once __DIR__ . '/../views/menu/index.php';
    }
}
```

---

## Week 9 — Laravel Migration, Eloquent Model & CRUD

### 1. Instruksi Task (dari `week9.pptx` Slide 11–16)
- **Task 01 — Create Database Structure**: Membuat migration (`create_categories_table`, `create_menus_table`) dengan `id`, kolom data, dan `timestamps()`.
- **Task 02 — Build Model**: Membuat Model `Menu extends Model` dengan `$fillable` dan relasi/query Eloquent (`all()`, `find()`, `create()`).
- **Task 03 — Build CRUD**: Mengintegrasikan Laravel + Migration + Model + Eloquent menjadi fitur CRUD lengkap (**Create, Read, Update, Delete**) berbasis database, bukan hard-code.

### 2. Status Audit & Perbaikan
- Sebelumnya `Week_9/laravel` hanya memiliki route `GET /` (`MenuController@index` untuk Read) tanpa form/route Create, Update, dan Delete.
- **Perbaikan yang dilakukan**: Menambahkan route CRUD lengkap di `Week_9/laravel/routes/web.php`, method `create`, `store`, `edit`, `update`, `destroy` di `MenuController.php`, tombol `+ Tambah Menu`, `Edit`, dan `Hapus` di `resources/views/menu/index.blade.php`, serta view `menu/create.blade.php` dan `menu/edit.blade.php`.

### 3. Potongan Kode Lengkap (`Week_9/laravel/`)
```php
// database/migrations/2026_11_11_033211_create_menus_table.php
Schema::create('menus', function (Blueprint $table) {
    $table->id();
    $table->foreignId('category_id')->constrained('categories')->cascadeOnDelete();
    $table->string('nama');
    $table->unsignedInteger('harga');
    $table->string('gambar')->nullable();
    $table->string('status')->default('Tersedia');
    $table->text('deskripsi')->nullable();
    $table->timestamps();
});
```
```php
// app/Models/Menu.php
class Menu extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id', 'nama', 'harga', 'gambar', 'status', 'deskripsi',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
}
```
```php
// routes/web.php
Route::get('/', [MenuController::class, 'index'])->name('menu.index');
Route::get('/menus/create', [MenuController::class, 'create'])->name('menu.create');
Route::post('/menus', [MenuController::class, 'store'])->name('menu.store');
Route::get('/menus/{id}/edit', [MenuController::class, 'edit'])->name('menu.edit');
Route::put('/menus/{id}', [MenuController::class, 'update'])->name('menu.update');
Route::delete('/menus/{id}', [MenuController::class, 'destroy'])->name('menu.destroy');
```
```php
// app/Http/Controllers/MenuController.php (CRUD methods)
public function store(Request $request): RedirectResponse
{
    Menu::create([
        'category_id' => $request->input('category_id'),
        'nama' => $request->input('nama'),
        'harga' => (int) $request->input('harga'),
        'gambar' => $request->input('gambar') ?: 'asset/images.jpeg',
        'status' => $request->input('status') ?: 'Tersedia',
        'deskripsi' => $request->input('deskripsi'),
    ]);

    return redirect()->route('menu.index')->with('success', 'Menu berhasil ditambahkan.');
}

public function update(Request $request, int $id): RedirectResponse
{
    $menu = Menu::findOrFail($id);
    $menu->update([
        'category_id' => $request->input('category_id'),
        'nama' => $request->input('nama'),
        'harga' => (int) $request->input('harga'),
        'gambar' => $request->input('gambar') ?: $menu->gambar,
        'status' => $request->input('status') ?: $menu->status,
        'deskripsi' => $request->input('deskripsi'),
    ]);

    return redirect()->route('menu.index')->with('success', 'Menu berhasil diperbarui.');
}

public function destroy(int $id): RedirectResponse
{
    $menu = Menu::findOrFail($id);
    $menu->delete();

    return redirect()->route('menu.index')->with('success', 'Menu berhasil dihapus.');
}
```

---

## Week 10 — Controller, Request Validation & RESTful API

### 1. Instruksi Task (dari `week10.pptx` Slide 16–21)
- **Task 01 — Move CRUD into Controller**: Memindahkan logika CRUD ke Controller (`index`, `store`, `show`, `update`, `destroy`).
- **Task 02 — Add Request & Validation**: Menambahkan `$request->validate([...])` pada `store` dan `update` (misalnya `required|max:100`), mengembalikan `422` saat input tidak valid.
- **Task 03 — Build RESTful API**: Mendaftarkan `Route::apiResource(...)` pada `routes/api.php` untuk endpoint `GET`, `POST`, `GET/{id}`, `PUT/PATCH`, `DELETE` yang mengembalikan JSON response dengan HTTP status code yang tepat (`200`, `201`, `404`, `422`).

### 2. Status Audit
- **Sudah 100% sesuai (Skip)**. `Week_10/laravel/app/Http/Controllers/Api/MenuApiController.php` dan `routes/api.php` mengimplementasikan seluruh endpoint RESTful CRUD beserta validasi dan response JSON.

### 3. Potongan Kode Lengkap (`Week_10/laravel/`)
```php
// routes/api.php
Route::apiResource('menus', MenuApiController::class);
```
```php
// app/Http/Controllers/Api/MenuApiController.php
public function store(Request $request): JsonResponse
{
    $validated = $request->validate([
        'category_id' => ['required', 'integer', 'exists:categories,id'],
        'nama' => ['required', 'string', 'max:100'],
        'harga' => ['required', 'integer', 'min:0'],
        'gambar' => ['nullable', 'string', 'max:255'],
        'status' => ['nullable', 'string', 'max:50'],
        'deskripsi' => ['nullable', 'string'],
    ]);

    $menu = Menu::create([
        'category_id' => $validated['category_id'],
        'nama' => $validated['nama'],
        'harga' => $validated['harga'],
        'gambar' => $validated['gambar'] ?? 'asset/images.jpeg',
        'status' => $validated['status'] ?? 'Tersedia',
        'deskripsi' => $validated['deskripsi'] ?? null,
    ]);

    $menu->load('category');

    return response()->json([
        'message' => 'Menu berhasil ditambahkan.',
        'data' => $menu,
    ], 201);
}
```

---

## Week 11 — JWT Authentication & Protected API

### 1. Instruksi Task (dari `week11.pptx` Slide 13–18)
- **Task 01 — Implement JWT Login**: Membuat endpoint `POST /api/login` yang memverifikasi email & password user lalu mengembalikan `access_token` dan `token_type: "bearer"`.
- **Task 02 — Protect API**: Melindungi endpoint API dengan JWT Middleware (`jwt.auth`) sehingga request tanpa token atau token invalid ditolak dengan `401 Unauthorized`, sedangkan token valid diterima.
- **Task 03 — Test JWT Authentication**: Pengujian skenario login, akses dengan Bearer token (`200`), tanpa token (`401`), dan token invalid (`401`).

### 2. Status Audit
- **Sudah 100% sesuai (Skip)**. `AuthController.php`, `JwtService.php`, `JwtMiddleware.php`, dan `routes/api.php` telah lengkap dan teruji.

### 3. Potongan Kode Lengkap (`Week_11/laravel/`)
```php
// routes/api.php
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('jwt.auth')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::get('/categories', [MenuApiController::class, 'categories']);
    Route::apiResource('menus', MenuApiController::class);
});
```
```php
// app/Http/Controllers/Api/AuthController.php
public function login(Request $request): JsonResponse
{
    $credentials = $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required', 'string'],
    ]);

    $user = User::where('email', $credentials['email'])->first();

    if (! $user || ! Hash::check($credentials['password'], $user->password)) {
        return response()->json(['message' => 'Email atau password salah.'], 401);
    }

    $token = $this->jwtService->generateToken($user);

    return response()->json([
        'access_token' => $token,
        'token_type' => 'bearer',
        'user' => ['id' => $user->id, 'name' => $user->name, 'email' => $user->email],
    ], 200);
}
```
```php
// app/Http/Middleware/JwtMiddleware.php
public function handle(Request $request, Closure $next): Response
{
    $token = $request->bearerToken();
    if (! $token) {
        return response()->json(['message' => 'Unauthenticated.'], 401);
    }

    try {
        $decoded = $this->jwtService->verifyToken($token);
        $userId = $decoded->sub ?? $decoded->userId ?? null;
        $user = $userId ? User::find($userId) : null;

        if (! $user) {
            return response()->json(['message' => 'Token is invalid.'], 401);
        }
        $request->setUserResolver(static fn () => $user);
    } catch (Throwable) {
        return response()->json(['message' => 'Token is invalid.'], 401);
    }

    return $next($request);
}
```

---

## Week 12 — File Storage, File Upload & Validation

### 1. Instruksi Task (dari `week12.html`)
- **Task 01 — Add Image Field**: Menambahkan kolom `image` (`nullable()`) pada tabel `programs` via migration dan menambahkannya ke `$fillable` model `Program`.
- **Task 02 — Build File Upload**: Membuat form `enctype="multipart/form-data"` dengan input `name="image"`, menerima file di controller dengan `$request->file('image')`, dan menyimpannya via `$file->store('programs', 'public')`.
- **Task 03 — Add File Validation**: Validasi `required|image|max:2048` beserta pesan error yang jelas.
- **Task 04 — Display Uploaded Image**: Menampilkan gambar dari storage menggunakan `asset('storage/' . $program->image)` dan `alt`.

### 2. Status Audit
- **Sudah 100% sesuai (Skip)**. Seluruh Task 01–04 terintegrasi pada `ProgramController.php`, `Program.php`, migration `add_image_to_programs_table.php`, dan `resources/views/programs/index.blade.php`.

### 3. Potongan Kode Lengkap (`Week_12/laravel/`)
```php
// database/migrations/2026_12_02_000001_add_image_to_programs_table.php
Schema::table('programs', function (Blueprint $table) {
    $table->string('image')->nullable()->after('description');
});
```
```php
// app/Models/Program.php
protected $fillable = ['name', 'description', 'image'];
```
```php
// app/Http/Controllers/ProgramController.php
public function store(Request $request): RedirectResponse
{
    $validated = $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'description' => ['nullable', 'string'],
        'image' => ['required', 'image', 'max:2048'],
    ]);

    $path = $request->file('image')->store('programs', 'public');

    Program::create([
        'name' => $validated['name'],
        'description' => $validated['description'] ?? null,
        'image' => $path,
    ]);

    return redirect()->route('programs.index')->with('success', 'Program dan gambar berhasil ditambahkan.');
}
```
```blade
{{-- resources/views/programs/index.blade.php --}}
<form action="{{ route('programs.store') }}" method="POST" enctype="multipart/form-data">
    @csrf
    <input type="file" id="image" name="image" accept="image/*">
    ...
</form>

<img src="{{ asset('storage/' . $program->image) }}" alt="{{ $program->name }}" class="w-full h-48 object-cover">
```

---

## Week 13 — CORS & Full-Stack API Integration

### 1. Instruksi Task (dari `week13.html`)
- **Task 01 — Configure CORS**: Mengonfigurasi `config/cors.php` (`allowed_origins`) agar frontend (`http://localhost:3000`) dapat memanggil API Laravel (`http://localhost:8000`) tanpa CORS error.
- **Task 02 — Consume Program API**: Menggunakan `fetch()` untuk memanggil `GET /api/programs`, memproses JSON response, dan merender daftar program secara dinamis.
- **Task 03 — Connect CRUD to Frontend**: Menghubungkan operasi Create (`POST`), Read (`GET`), Update (`PUT`), Delete (`DELETE`) di UI frontend dengan endpoint REST API + Bearer JWT token serta menangani response sukses dan error.

### 2. Status Audit
- **Sudah 100% sesuai (Skip)**. `Week_13/laravel/config/cors.php` mengizinkan `http://localhost:3000` dan `http://127.0.0.1:3000`, dan `Week_13/frontend/programs.html` + `programs.js` mengimplementasikan Login JWT + full CRUD + FormData upload.

### 3. Potongan Kode Lengkap (`Week_13/`)
```php
// laravel/config/cors.php
return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => [
        'http://localhost:3000',
        'http://127.0.0.1:3000',
    ],
    'allowed_headers' => ['*'],
    'supports_credentials' => false,
];
```
```javascript
// frontend/programs.js
const API_BASE_URL = 'http://localhost:8000/api';

async function fetchPrograms() {
    const token = getToken();
    const response = await fetch(`${API_BASE_URL}/programs`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    });
    const data = await response.json();
    renderPrograms(data.data);
}
```

---

## Week 14 — SEO & Frontend Optimization

### 1. Instruksi Task (dari `week14.html` Slide 10)
- Perbaiki `title` dan `meta description` yang unik dan relevan.
- Rapikan heading hierarchy (`h1`, `h2`, `h3`) dan semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`).
- Gunakan URL yang deskriptif.
- Optimalkan gambar (`loading="lazy"`, `decoding="async"`, `width`/`height`) dan `alt` text.
- Periksa `sitemap.xml`, `robots.txt`, `canonical`, dan kesiapan HTTPS.
- Uji performa halaman (LCP, INP, CLS).

### 2. Status Audit & Perbaikan
- `Week_14/frontend/` (`index.html`, `programs.html`, `script.js`, `robots.txt`, `sitemap.xml`) sudah menerapkan seluruh checklist SEO dan optimasi gambar.
- **Perbaikan yang dilakukan pada `Week_14/laravel/`**: Menambahkan `<meta name="description">` dan `<link rel="canonical">` pada `resources/views/layouts/app.blade.php`, memperbarui `public/robots.txt` (`Allow: /` + `Sitemap:`), serta membuat `public/sitemap.xml`.

### 3. Potongan Kode Lengkap (`Week_14/`)
```html
<!-- frontend/index.html -->
<title>Menu Cafe Online via QR Code | Kape QR Menu</title>
<meta name="description" content="Lihat menu makanan, minuman, dan snack Kape QR Menu, lalu cari menu favoritmu langsung dari meja.">
<link rel="canonical" href="https://kapeqrmenu.example.com/">
```
```javascript
// frontend/script.js (optimasi gambar)
<img src="${item.gambar}" alt="${item.nama}" width="400" height="300" loading="lazy" decoding="async" class="w-full h-full object-cover">
```
```blade
{{-- laravel/resources/views/layouts/app.blade.php --}}
<title>{{ $title ?? 'Menu Cafe Online via QR Code | Kape QR Menu' }}</title>
<meta name="description" content="{{ $metaDescription ?? 'Lihat menu makanan, minuman, dan snack Kape QR Menu, lalu pesan langsung dari meja kamu.' }}">
<link rel="canonical" href="{{ url()->current() }}">
```
```text
# public/robots.txt
User-agent: *
Allow: /

Sitemap: https://kapeqrmenu.example.com/sitemap.xml
```
```xml
<!-- public/sitemap.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://kapeqrmenu.example.com/</loc></url>
  <url><loc>https://kapeqrmenu.example.com/programs</loc></url>
</urlset>
```
