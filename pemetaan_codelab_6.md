# Pemetaan Rubrik & Arsitektur — Codelab Modul 6 (Versi Terbaru)

Dokumen ini memetakan seluruh aspek penilaian **Codelab Modul 6 (Total 10%)** berdasarkan `modul_6_terbaru.pdf` (halaman 6, 27, dan 30) ke struktur monorepo `CODELAB-4-WEB` (`backend/` + `frontend/`).

---

## 1. Peta Rubrik Codelab Terbaru (Hal. 30 — Total 10%)

| Rubrik Codelab (Hal. 30) | Bobot | File yang Diperlihatkan (Kode) | Implementasi & Kesesuaian Modul Terbaru |
| :--- | :---: | :--- | :--- |
| **1. Konfigurasi terpusat lewat `apiFetch`** | **5%** | • `frontend/js/config.js`<br>• `frontend/js/api.js` (`apiFetch`)<br>• `frontend/js/index.js`<br>• `backend/config/cors.php` | Base URL disimpan terpusat di `config.js` (`API_BASE_URL`). Seluruh request (`GET`, `POST`, `DELETE`) berjalan melalui satu fungsi **`apiFetch(endpoint, options)`** yang otomatis menyusun URL, melampirkan header `Accept`/`Content-Type`/`Authorization`, memeriksa `response.ok`, dan melempar error terstruktur (`error.status`, `error.body`). |
| **2. `GET`, `POST`, `DELETE` buku** | **5%** | • `frontend/index.html` (`<form id="book-form" novalidate>`, `#error-title`, `#error-author`, `#error-file_path`)<br>• `frontend/js/index.js` (`fetchBooks`, `submitBook`, `deleteBook`, `renderFieldErrors`)<br>• `backend/app/Http/Controllers/BookController.php` & `StoreBookRequest.php` | • **`GET /api/books`:** Loading state (`Memuat data buku...`), render data asli database, dan error state jika gagal.<br>• **`POST /api/books`:** Pencegahan double-submit, sukses `201` auto-refresh tanpa reload, gagal `422` tampil per field (bukan `alert()` generik).<br>• **`DELETE /api/books/{id}`:** Meminta konfirmasi `confirm()` sebelum menghapus; jika dibatalkan **tidak ada request terkirim**, jika dikonfirmasi buku hilang dari UI & database. |

---

## 2. Struktur Arsitektur (`CODELAB-4-WEB`)

```text
CODELAB-4-WEB/
├── backend/                     # REST API Laravel (Modul 4-5)
│   ├── app/Http/Controllers/    # BookController (index, store, destroy)
│   ├── app/Http/Requests/       # StoreBookRequest (validasi 422)
│   ├── app/Http/Resources/      # BookResource (format JSON + file_url)
│   ├── config/cors.php          # allowed_origins Live Server (5500) & Vite (5173)
│   └── routes/api.php           # Endpoint /api/books (GET, POST, DELETE)
└── frontend/                    # Frontend HTML/CSS/JS Murni (Modul 6)
    ├── index.html               # Form tambah buku + katalog buku
    ├── css/style.css            # Styling clean & indikator status/error
    └── js/
        ├── config.js            # Sentralisasi API_BASE_URL
        ├── api.js               # Fungsi terpusat apiFetch()
        └── index.js             # fetchBooks(), submitBook(), deleteBook()
```
