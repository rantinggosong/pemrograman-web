@extends('layouts.kape')

@section('title', 'Admin Dashboard | Kape QR Menu')
@section('meta_description', 'Dashboard admin lokal untuk memantau pesanan masuk dan mengelola daftar menu Kape QR Menu.')
@section('body_class', 'kape-admin-body')

@push('head')
<meta name="robots" content="noindex, nofollow">
@endpush

@section('content')
<div class="kape-admin-shell">
    <header class="kape-admin-header">
        <div>
            <h1 class="kape-admin-title">Admin Kape QR Menu</h1>
            <p class="kape-admin-subtitle">Mode demo zero-DB &middot; Sinkronisasi real-time antar tab</p>
        </div>

        <nav class="kape-admin-actions" aria-label="Navigasi cepat admin">
            <a href="/menu" class="kape-link-pill">Lihat Menu</a>
            <a href="/menu?meja=01" class="kape-link-pill">QR Meja 01</a>
            <a href="/menu?meja=05" class="kape-link-pill">QR Meja 05</a>
            <a href="/programs" class="kape-link-pill">Programs W12</a>
            <button id="kape-reset-btn" type="button" class="kape-link-pill kape-link-pill--danger">Reset Demo</button>

            <div class="kape-bell-wrap">
                <button id="kape-bell-btn" class="kape-bell-btn" type="button" aria-label="Notifikasi pesanan masuk" aria-expanded="false" aria-controls="kape-notif-panel">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                    <span id="kape-bell-badge" class="kape-bell-badge" hidden>0</span>
                </button>

                <div id="kape-notif-panel" class="kape-notif-panel" hidden>
                    <div class="kape-notif-head">
                        <span>Pesanan Baru</span>
                        <span id="kape-notif-count">0 item</span>
                    </div>
                    <div id="kape-notif-list" class="kape-notif-list"></div>
                </div>
            </div>
        </nav>
    </header>

    <main style="display: flex; flex-direction: column; gap: 24px;">
        {{-- Pesanan Masuk --}}
        <section class="kape-panel" aria-labelledby="kape-orders-heading">
            <div class="kape-panel-head">
                <h2 id="kape-orders-heading" class="kape-panel-title">Pesanan Masuk</h2>
                <span id="kape-orders-count" class="kape-count-chip">0 pesanan</span>
            </div>
            <div id="kape-orders-grid" class="kape-orders-grid"></div>
        </section>

        {{-- CRUD Menu --}}
        <section class="kape-panel" aria-labelledby="kape-crud-heading">
            <div class="kape-panel-head">
                <h2 id="kape-crud-heading" class="kape-panel-title">Kelola Menu (26 Menu Awal)</h2>
                <span id="kape-menus-count" class="kape-count-chip">0 menu</span>
            </div>

            <form id="kape-menu-form">
                <input id="menu-edit-id" type="hidden" value="">
                <div class="kape-form-grid">
                    <div class="kape-field">
                        <label for="menu-nama">Nama Menu</label>
                        <input id="menu-nama" class="kape-input" type="text" required placeholder="Contoh: Kopi Susu Gula Aren">
                    </div>
                    <div class="kape-field">
                        <label for="menu-kategori">Kategori</label>
                        <select id="menu-kategori" class="kape-select" required>
                            <option value="Minuman">Minuman</option>
                            <option value="Makanan">Makanan</option>
                            <option value="Snack">Snack</option>
                        </select>
                    </div>
                    <div class="kape-field">
                        <label for="menu-harga">Harga (IDR)</label>
                        <input id="menu-harga" class="kape-input" type="number" min="0" step="500" required placeholder="25000">
                    </div>
                    <div class="kape-field">
                        <label for="menu-rating">Rating (1.0 - 5.0)</label>
                        <input id="menu-rating" class="kape-input" type="number" min="1" max="5" step="0.1" value="4.7" required>
                    </div>
                    <div class="kape-field">
                        <label for="menu-status">Status</label>
                        <select id="menu-status" class="kape-select" required>
                            <option value="Tersedia">Tersedia</option>
                            <option value="Best Seller">Best Seller</option>
                            <option value="Promo">Promo</option>
                            <option value="Habis">Habis</option>
                        </select>
                    </div>
                    <div class="kape-field">
                        <label for="menu-gambar">Gambar Lokal</label>
                        <select id="menu-gambar" class="kape-select"></select>
                    </div>
                    <div class="kape-field kape-field--full">
                        <label for="menu-deskripsi">Deskripsi</label>
                        <textarea id="menu-deskripsi" class="kape-textarea" rows="2" placeholder="Deskripsi singkat menu..."></textarea>
                    </div>
                    <div class="kape-field kape-field--full">
                        <label class="kape-checkbox-row" for="menu-favorite">
                            <input id="menu-favorite" type="checkbox">
                            <span>Tampilkan sebagai Menu Favorit</span>
                        </label>
                    </div>
                </div>

                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    <button id="menu-submit-btn" type="submit" class="kape-btn kape-btn--primary">Tambah Menu</button>
                    <button id="menu-cancel-btn" type="button" class="kape-btn kape-btn--soft" hidden>Batal Edit</button>
                </div>
            </form>

            <div class="kape-table-wrap">
                <table class="kape-table">
                    <thead>
                        <tr>
                            <th>Foto</th>
                            <th>Nama</th>
                            <th>Kategori</th>
                            <th>Harga</th>
                            <th>Rating</th>
                            <th>Status</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody id="kape-menus-tbody"></tbody>
                </table>
            </div>
        </section>
    </main>
</div>

<div id="kape-admin-toast" class="kape-toast" role="status" aria-live="polite"></div>
@endsection

@push('scripts')
<script src="/js/kape-admin.js"></script>
@endpush
