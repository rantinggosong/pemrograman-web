@extends('layouts.kape')

@section('title', 'Menu | Kape QR Menu')
@section('meta_description', 'Jelajahi menu favorit makanan, minuman, dan snack di Kape QR Menu. Pesan langsung dari meja kamu dengan cepat.')
@section('body_class', 'kape-menu-body')

@section('content')
<div class="kape-phone-frame">
    <header class="kape-header">
        <h1 class="kape-title">Menu</h1>
        <div class="kape-header-actions">
            <span id="kape-table-badge" class="kape-table-badge" hidden></span>

            <div class="kape-bell-wrap">
                <button id="kape-bell-btn" class="kape-bell-btn" type="button" aria-label="Notifikasi pesanan" aria-expanded="false" aria-controls="kape-notif-panel">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                    <span id="kape-bell-badge" class="kape-bell-badge" hidden>0</span>
                </button>

                <div id="kape-notif-panel" class="kape-notif-panel" hidden>
                    <div class="kape-notif-head"><span>Status Pesanan</span><button id="kape-notif-clear" type="button" class="kape-btn kape-btn--soft">Bersihkan</button></div>
                    <div id="kape-notif-list" class="kape-notif-list"></div>
                </div>
            </div>
        </div>
    </header>

    <div class="kape-search-wrap">
        <search>
            <label class="kape-search" for="kape-search-input">
                <svg class="kape-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7"></circle>
                    <line x1="20" y1="20" x2="16.2" y2="16.2"></line>
                </svg>
                <input
                    id="kape-search-input"
                    class="kape-search-input"
                    type="search"
                    placeholder="Cari makanan dan minuman..."
                    aria-label="Cari makanan dan minuman"
                    autocomplete="off"
                >
            </label>
        </search>
    </div>

    <main class="kape-main">
        <section aria-labelledby="kape-fav-heading">
            <h2 id="kape-fav-heading" class="kape-section-heading">Menu Favorit</h2>

            <nav id="kape-category-nav" class="kape-category-nav" aria-label="Kategori menu"></nav>

            <div id="kape-menu-grid" class="kape-menu-grid" aria-live="polite"></div>

            <div class="kape-more-wrap">
                <button id="kape-more-btn" class="kape-more-btn" type="button" hidden>
                    Lihat Lebih Banyak
                </button>
            </div>
        </section>
    </main>

    <footer class="kape-footer">
        <p>Kape QR Menu &middot; Pesan langsung dari meja kamu</p>
    </footer>
</div>

{{-- Detail Menu Slide-up Sheet --}}
<div id="kape-sheet-backdrop" class="kape-sheet-backdrop" role="dialog" aria-modal="true" aria-labelledby="kape-sheet-name" aria-hidden="true">
    <article class="kape-sheet">
        <div class="kape-sheet-top">
            <button id="kape-sheet-back" class="kape-sheet-back" type="button" aria-label="Kembali ke daftar menu">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
            </button>
            <div class="kape-sheet-photo-ring">
                <img id="kape-sheet-photo" class="kape-sheet-photo" src="" alt="" width="196" height="196" decoding="async">
            </div>
        </div>

        <div class="kape-sheet-panel">
            <div class="kape-sheet-header">
                <h2 id="kape-sheet-name" class="kape-sheet-name"></h2>
                <p id="kape-sheet-desc" class="kape-sheet-desc"></p>
                <span id="kape-sheet-soldout" class="kape-sheet-soldout" hidden>Stok sedang habis</span>
            </div>

            <div class="kape-note-field">
                <label for="kape-note-input" class="kape-note-label">Catatan Pesanan (opsional)</label>
                <textarea
                    id="kape-note-input"
                    class="kape-note-input"
                    rows="2"
                    maxlength="200"
                    placeholder="Contoh: tanpa es, pedas sedang, gula sedikit"
                ></textarea>
            </div>

            <div class="kape-qty-row">
                <div class="kape-stepper" aria-label="Jumlah pesanan">
                    <button id="kape-qty-minus" class="kape-step-btn" type="button" aria-label="Kurangi jumlah">&minus;</button>
                    <span id="kape-qty-val" class="kape-qty-val">01</span>
                    <button id="kape-qty-plus" class="kape-step-btn" type="button" aria-label="Tambah jumlah">+</button>
                </div>
                <strong id="kape-total-price" class="kape-total-price">Rp 0</strong>
            </div>

            <button id="kape-order-btn" class="kape-order-btn" type="button">Pesan</button>
        </div>
    </article>
</div>

<div id="kape-toast" class="kape-toast" role="status" aria-live="polite"></div>
@endsection

@push('scripts')
<script src="/js/kape-menu.js"></script>
@endpush
