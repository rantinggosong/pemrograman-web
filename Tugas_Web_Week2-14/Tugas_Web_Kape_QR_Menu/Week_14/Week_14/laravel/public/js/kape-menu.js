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

    const bellBtn = document.getElementById('kape-bell-btn');
    const bellBadge = document.getElementById('kape-bell-badge');
    const notifPanel = document.getElementById('kape-notif-panel');
    const notifList = document.getElementById('kape-notif-list');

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

    function renderNotifications() {
        const meja = tableCode || 'Tanpa Meja';
        const orders = store.getOrders().filter(function (o) { return o.meja === meja && !o.bersih_user; });
        const unread = orders.filter(function (o) { return o.belum_dibaca; });
        // Panel terbuka di tab yang sedang dilihat = sudah dibaca
        const seen = !notifPanel.hidden && document.visibilityState === 'visible';
        const count = seen ? 0 : unread.length;

        bellBadge.textContent = count > 99 ? '99+' : String(count);
        bellBadge.hidden = count === 0;
        bellBtn.setAttribute('aria-label', 'Notifikasi pesanan' + (count ? ', ' + count + ' baru' : ''));

        notifList.innerHTML = '';
        document.getElementById('kape-notif-clear').hidden = orders.length === 0;
        if (orders.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'kape-notif-empty';
            empty.textContent = 'Tidak ada notifikasi.';
            notifList.appendChild(empty);
        }

        orders.forEach(function (order) {
            const item = document.createElement('div');
            item.className = 'kape-notif-item';

            const top = document.createElement('div');
            top.className = 'kape-notif-item-top';
            const name = document.createElement('span');
            name.textContent = order.nama + ' x' + order.qty;
            const status = document.createElement('span');
            status.textContent = order.status === 'Baru' ? 'Menunggu' : order.status;
            top.appendChild(name);
            top.appendChild(status);

            const meta = document.createElement('div');
            meta.className = 'kape-notif-item-meta';
            meta.textContent = 'Dipesan ' + order.waktu;

            item.appendChild(top);
            item.appendChild(meta);
            notifList.appendChild(item);
        });

        if (seen && unread.length) {
            store.markOrdersRead(unread.map(function (o) { return o.id; }));
        }
    }

    function setNotifOpen(open) {
        notifPanel.hidden = !open;
        bellBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        renderNotifications();
    }

    document.getElementById('kape-notif-clear').addEventListener('click', function () {
        const meja = tableCode || 'Tanpa Meja';
        const ids = store.getOrders()
            .filter(function (o) { return o.meja === meja; })
            .map(function (o) { return o.id; });
        store.clearNotifications(ids, 'bersih_user');
    });

    bellBtn.addEventListener('click', function () {
        setNotifOpen(notifPanel.hidden);
    });

    document.addEventListener('click', function (e) {
        if (!notifPanel.hidden && !notifPanel.contains(e.target) && !bellBtn.contains(e.target)) {
            setNotifOpen(false);
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !notifPanel.hidden) setNotifOpen(false);
    });

    document.addEventListener('visibilitychange', renderNotifications);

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
        renderNotifications();
        renderCategories();
        renderMenus(false);
    });

    updateTableBadge();
    store.init().then(function () {
        renderNotifications();
        renderCategories();
        renderMenus(false);
    });
})();
