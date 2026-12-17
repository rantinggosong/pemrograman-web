# Pemetaan Rubrik & Arsitektur — Codelab Modul 6

Dokumen ini memetakan seluruh aspek penilaian **Codelab Modul 6 (Total 10%)** pada `modul 6.pdf` (halaman 24 & 27) ke struktur folder monorepo `CODELAB-4-WEB` (`backend/` + `frontend/`).

---

## 1. Peta Rubrik Codelab (10%)

| Rubrik Codelab (Hal. 27) | Bobot | File yang Diperlihatkan (Kode) | Implementasi & Kesesuaian Modul |
| :--- | :---: | :--- | :--- |
| **1. Base URL API tersentralisasi (bukan hardcode berulang)** | **2%** | • `CODELAB-4-WEB/frontend/js/config.js`<br>• `CODELAB-4-WEB/frontend/js/app.js`<br>• `CODELAB-4-WEB/backend/config/cors.php` | Konstanta `API_BASE_URL` disimpan terpusat di `config.js` (`http://127.0.0.1:8000/api`) dan di-import oleh `app.js` untuk seluruh pemanggilan `fetch`. CORS backend mengizinkan origin Live Server (`http://127.0.0.1:5500`). |
| **2. Integrasi GET (katalog buku) dengan loading & error state** | **4%** | • `CODELAB-4-WEB/frontend/js/app.js` (`fetchBooks`, `renderCatalog`, `renderBookItem`, `setCatalogStatus`)<br>• `CODELAB-4-WEB/backend/app/Http/Controllers/BookController.php` (`index`)<br>• `CODELAB-4-WEB/backend/app/Http/Resources/BookResource.php` | Memanggil `GET ${API_BASE_URL}/books`, menampilkan loading state (`Memuat data buku...`), merender data asli database (`id`, `title`, `author`, `is_available`, `member`, `file_path`, `file_url`) secara aman (`textContent`), serta menampilkan pesan error jika `fetch` gagal / server mati. |
| **3. Integrasi POST (form tambah buku) dengan penanganan sukses & error 422 per field** | **4%** | • `CODELAB-4-WEB/frontend/index.html` (`<form id="book-form" novalidate>`, `#error-title`, `#error-author`, `#error-file_path`)<br>• `CODELAB-4-WEB/frontend/js/app.js` (`submitBook`, `renderFieldErrors`, `clearFieldErrors`)<br>• `CODELAB-4-WEB/backend/app/Http/Requests/StoreBookRequest.php` | Mengirim `POST ${API_BASE_URL}/books` memakai `FormData` + header `Accept: application/json`. Jika valid (`201 Created`), form di-reset dan `fetchBooks()` memperbarui daftar **tanpa reload halaman**. Jika tidak valid (`422`), `renderFieldErrors()` menampilkan pesan error per field tepat di bawah input terkait, bukan `alert()` generik. |

---

## 2. Struktur Arsitektur Project (`CODELAB-4-WEB`)

```text
CODELAB-4-WEB/
├── backend/                     # REST API Laravel (Modul 4-5)
│   ├── app/Http/Controllers/    # BookController (index, store, dll.)
│   ├── app/Http/Requests/       # StoreBookRequest (validasi 422)
│   ├── app/Http/Resources/      # BookResource (format JSON konsisten)
│   ├── config/cors.php          # Konfigurasi allowed_origins Live Server
│   └── routes/api.php           # Endpoint /api/books (public GET & POST)
└── frontend/                    # Frontend HTML/CSS/JS Murni (Modul 6)
    ├── index.html               # Form tambah buku + kontainer katalog
    ├── css/style.css            # Styling clean & indikator error/status
    └── js/
        ├── config.js            # Sentralisasi API_BASE_URL
        └── app.js               # Logika fetch GET/POST, state, & DOM render
```
