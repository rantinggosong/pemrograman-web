(function () {
    'use strict';

    const store = window.KapeDemoStore;
    if (!store) return;

    const STEP = 4;
    const CARD_TINTS = ['kape-card--peach', 'kape-card--cream', 'kape-card--sage'];

    const tableBadge = document.getElementById('kape-table-badge');
    const searchInput = document.getElementById('kape-search-input');
    const categoryNav = document.getElementById('kape-category-nav');
    const menuGrid = document.getElementById('kape-menu-grid');
    const moreBtn = document.getElementById('kape-more-btn');

    const sheetBackdrop = document.getElementById('kape-sheet-backdrop');
    const sheetBack = document.getElementById('kape-sheet-back');
    const sheetPhoto = document.getElementById('kape-sheet-photo');
    const sheetName = document.getElementById('kape-sheet-name');
    const sheetDesc = document.getElementById('kape-sheet-desc');
    const sheetSoldout = document.getElementById('kape-sheet-soldout');
    const noteInput = document.getElementById('kape-note-input');
    const qtyMinus = document.getElementById('kape-qty-minus');
    const qtyPlus = document.getElementById('kape-qty-plus');
    const qtyVal = document.getElementById('kape-qty-val');
    const totalPrice = document.getElementById('kape-total-price');
    const orderBtn = document.getElementById('kape-order-btn');
    const toastEl = document.getElementById('kape-toast');

    let activeCategory = 'Semua';
    let searchQuery = '';
    let visibleCount = STEP;
    let selectedMenu = null;
    let orderQty = 1;
    let tableCode = store.getTableFromUrl();
    let toastTimer = null;

    function updateTableBadge() {
        if (tableCode) {
            tableBadge.textContent = 'Meja ' + tableCode;
            tableBadge.hidden = false;
        } else {
            tableBadge.hidden = true;
        }
    }

    function getCategories() {
        const menus = store.getMenus();
        const extras = menus
            .map(function (m) { return m.kategori; })
            .filter(function (c, i, arr) { return c && arr.indexOf(c) === i; });
        const ordered = [];
        store.CATEGORIES.forEach(function (c) {
            if (ordered.indexOf(c) === -1) ordered.push(c);
        });
        extras.forEach(function (c) {
            if (ordered.indexOf(c) === -1) ordered.push(c);
        });
        return ['Semua'].concat(ordered);
    }

    function renderCategories() {
        const categories = getCategories();
        categoryNav.innerHTML = '';
        categories.forEach(function (cat) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'kape-cat-btn' + (cat === activeCategory ? ' is-active' : '');
            btn.textContent = cat;
            btn.setAttribute('aria-pressed', cat === activeCategory ? 'true' : 'false');
            btn.addEventListener('click', function () {
                if (activeCategory === cat) {
                    triggerSpin();
                    return;
                }
                activeCategory = cat;
                visibleCount = STEP;
                renderCategories();
                renderMenus(true);
            });
            categoryNav.appendChild(btn);
        });
    }

    function getFilteredMenus() {
        const menus = store.getMenus();
        const q = searchQuery.trim().toLowerCase();

        let result = menus.filter(function (m) {
            const matchCat = activeCategory === 'Semua' || m.kategori.toLowerCase() === activeCategory.toLowerCase();
            const matchSearch = !q ||
                m.nama.toLowerCase().includes(q) ||
                m.kategori.toLowerCase().includes(q);
            return matchCat && matchSearch;
        });

        // Sort favorites first when "Semua" is active and search is empty
        if (activeCategory === 'Semua' && !q) {
            result = result.slice().sort(function (a, b) {
                const fa = a.is_favorite ? 1 : 0;
                const fb = b.is_favorite ? 1 : 0;
                if (fb !== fa) return fb - fa;
                return (Number(a.id) || 0) - (Number(b.id) || 0);
            });
        }

        return result;
    }

    function triggerSpin() {
        menuGrid.classList.remove('is-spinning');
        void menuGrid.offsetWidth;
        menuGrid.classList.add('is-spinning');
    }

    function renderMenus(withSpin) {
        const filtered = getFilteredMenus();
        const slice = filtered.slice(0, visibleCount);

        menuGrid.innerHTML = '';

        if (filtered.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'kape-empty-state';
            const h3 = document.createElement('h3');
            h3.textContent = 'Menu tidak ditemukan';
            const p = document.createElement('p');
            p.textContent = 'Coba kata kunci atau kategori lain.';
            empty.appendChild(h3);
            empty.appendChild(p);
            menuGrid.appendChild(empty);
            moreBtn.hidden = true;
            return;
        }

        slice.forEach(function (item, idx) {
            const isSoldOut = String(item.status).toLowerCase() === 'habis';
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'kape-card ' + CARD_TINTS[idx % CARD_TINTS.length] + (isSoldOut ? ' is-sold-out' : '');
            card.setAttribute('aria-label', item.nama + ', kategori ' + item.kategori + ', harga ' + store.formatRupiah(item.harga));

            const photoWrap = document.createElement('div');
            photoWrap.className = 'kape-card-photo-wrap';
            const img = document.createElement('img');
            img.className = 'kape-card-photo';
            img.src = item.gambar || '/asset/images.jpeg';
            img.alt = item.nama;
            img.width = 92;
            img.height = 92;
            img.decoding = 'async';
            img.loading = idx < 4 ? 'eager' : 'lazy';
            img.onerror = function () {
                this.onerror = null;
                this.src = '/asset/images.jpeg';
            };
            photoWrap.appendChild(img);
            card.appendChild(photoWrap);

            if (isSoldOut) {
                const badge = document.createElement('span');
                badge.className = 'kape-status-pill';
                badge.textContent = 'Habis';
                card.appendChild(badge);
            }

            const body = document.createElement('div');
            body.className = 'kape-card-body';

            const name = document.createElement('h3');
            name.className = 'kape-card-name';
            name.textContent = item.nama;
            body.appendChild(name);

            const meta = document.createElement('div');
            meta.className = 'kape-card-meta';

            const cat = document.createElement('span');
            cat.className = 'kape-card-cat';
            cat.textContent = item.kategori;

            const rating = document.createElement('span');
            rating.className = 'kape-card-rating';
            const star = document.createElement('span');
            star.className = 'kape-star';
            star.setAttribute('aria-hidden', 'true');
            star.textContent = '★';
            const score = document.createElement('span');
            score.textContent = Number(item.rating || 4.7).toFixed(1);
            rating.appendChild(star);
            rating.appendChild(score);

            meta.appendChild(cat);
            meta.appendChild(rating);
            body.appendChild(meta);
            card.appendChild(body);

            card.addEventListener('click', function () {
                openSheet(item);
            });

            menuGrid.appendChild(card);
        });

        if (filtered.length <= STEP) {
            moreBtn.hidden = true;
        } else {
            moreBtn.hidden = false;
            moreBtn.textContent = visibleCount >= filtered.length
                ? 'Lihat Lebih Sedikit'
                : 'Lihat Lebih Banyak';
        }

        if (withSpin) {
            triggerSpin();
        }
    }

    function updateSheetPrice() {
        if (!selectedMenu) return;
        qtyVal.textContent = store.formatQty(orderQty);
        totalPrice.textContent = store.formatRupiah((Number(selectedMenu.harga) || 0) * orderQty);
    }

    function openSheet(item) {
        selectedMenu = item;
        orderQty = 1;
        noteInput.value = '';

        const isSoldOut = String(item.status).toLowerCase() === 'habis';
        sheetPhoto.src = item.gambar || '/asset/images.jpeg';
        sheetPhoto.alt = item.nama;
        sheetPhoto.onerror = function () {
            this.onerror = null;
            this.src = '/asset/images.jpeg';
        };
        sheetName.textContent = item.nama;
        sheetDesc.textContent = item.deskripsi || 'Sajian hangat pilihan terbaik dari Kape QR Menu.';
        sheetSoldout.hidden = !isSoldOut;
        orderBtn.disabled = isSoldOut;
        orderBtn.textContent = isSoldOut ? 'Habis' : 'Pesan';
        noteInput.disabled = isSoldOut;
        qtyMinus.disabled = isSoldOut;
        qtyPlus.disabled = isSoldOut;

        updateSheetPrice();

        sheetBackdrop.classList.add('is-open');
        sheetBackdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeSheet() {
        sheetBackdrop.classList.remove('is-open');
        sheetBackdrop.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        selectedMenu = null;
        orderQty = 1;
        noteInput.value = '';
    }

    function showToast(message) {
        toastEl.textContent = message;
        toastEl.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toastEl.classList.remove('is-visible');
        }, 3200);
    }

    moreBtn.addEventListener('click', function () {
        const filtered = getFilteredMenus();
        if (visibleCount >= filtered.length) {
            visibleCount = STEP;
            renderMenus(false);
            menuGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            visibleCount += STEP;
            renderMenus(false);
        }
    });

    searchInput.addEventListener('input', function (e) {
        searchQuery = e.target.value || '';
        visibleCount = STEP;
        renderMenus(false);
    });

    qtyMinus.addEventListener('click', function () {
        if (orderQty > 1) {
            orderQty -= 1;
            updateSheetPrice();
        }
    });

    qtyPlus.addEventListener('click', function () {
        orderQty += 1;
        updateSheetPrice();
    });

    sheetBack.addEventListener('click', closeSheet);
    sheetBackdrop.addEventListener('click', function (e) {
        if (e.target === sheetBackdrop) {
            closeSheet();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && sheetBackdrop.classList.contains('is-open')) {
            closeSheet();
        }
    });

    orderBtn.addEventListener('click', function () {
        if (!selectedMenu) return;
        if (orderQty < 1) return;
        if (String(selectedMenu.status).toLowerCase() === 'habis') return;

        const order = store.addOrder({
            menu_id: selectedMenu.id,
            nama: selectedMenu.nama,
            kategori: selectedMenu.kategori,
            qty: orderQty,
            harga_satuan: selectedMenu.harga,
            catatan: noteInput.value,
            meja: tableCode || 'Tanpa Meja',
        });

        const mejaLabel = tableCode ? ' · Meja ' + tableCode : '';
        showToast('Pesanan terkirim: ' + order.nama + ' (x' + order.qty + ')' + mejaLabel);
        closeSheet();
    });

    store.subscribe(function () {
        renderCategories();
        renderMenus(false);
    });

    updateTableBadge();
    store.init().then(function () {
        renderCategories();
        renderMenus(false);
    });
})();
