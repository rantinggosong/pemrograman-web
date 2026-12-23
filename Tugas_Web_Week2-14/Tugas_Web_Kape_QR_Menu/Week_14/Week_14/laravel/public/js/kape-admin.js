(function () {
    'use strict';

    const store = window.KapeDemoStore;
    if (!store) return;

    const resetBtn = document.getElementById('kape-reset-btn');
    const bellBtn = document.getElementById('kape-bell-btn');
    const bellBadge = document.getElementById('kape-bell-badge');
    const notifPanel = document.getElementById('kape-notif-panel');
    const notifCount = document.getElementById('kape-notif-count');
    const notifList = document.getElementById('kape-notif-list');

    const ordersCount = document.getElementById('kape-orders-count');
    const ordersGrid = document.getElementById('kape-orders-grid');

    const menusCount = document.getElementById('kape-menus-count');
    const menusTbody = document.getElementById('kape-menus-tbody');

    const menuForm = document.getElementById('kape-menu-form');
    const editIdInput = document.getElementById('menu-edit-id');
    const namaInput = document.getElementById('menu-nama');
    const kategoriInput = document.getElementById('menu-kategori');
    const hargaInput = document.getElementById('menu-harga');
    const ratingInput = document.getElementById('menu-rating');
    const statusInput = document.getElementById('menu-status');
    const gambarInput = document.getElementById('menu-gambar');
    const deskripsiInput = document.getElementById('menu-deskripsi');
    const favoriteInput = document.getElementById('menu-favorite');
    const submitBtn = document.getElementById('menu-submit-btn');
    const cancelBtn = document.getElementById('menu-cancel-btn');
    const toastEl = document.getElementById('kape-admin-toast');

    let toastTimer = null;

    function showToast(message) {
        toastEl.textContent = message;
        toastEl.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toastEl.classList.remove('is-visible');
        }, 2800);
    }

    function populateImageOptions() {
        gambarInput.innerHTML = '';
        store.LOCAL_IMAGES.forEach(function (img) {
            const opt = document.createElement('option');
            opt.value = img.path;
            opt.textContent = img.label;
            gambarInput.appendChild(opt);
        });
    }

    function renderNotifications(orders) {
        const newOrders = orders.filter(function (o) { return o.status === 'Baru'; });
        const count = newOrders.length;

        bellBadge.textContent = count > 99 ? '99+' : String(count);
        bellBadge.hidden = count === 0;
        notifCount.textContent = count + ' baru';

        notifList.innerHTML = '';
        if (count === 0) {
            const empty = document.createElement('p');
            empty.className = 'kape-notif-empty';
            empty.textContent = 'Belum ada pesanan baru.';
            notifList.appendChild(empty);
            return;
        }

        newOrders.forEach(function (order) {
            const item = document.createElement('div');
            item.className = 'kape-notif-item';

            const top = document.createElement('div');
            top.className = 'kape-notif-item-top';
            const name = document.createElement('span');
            name.textContent = order.nama;
            const qty = document.createElement('span');
            qty.textContent = 'x' + order.qty;
            top.appendChild(name);
            top.appendChild(qty);

            const meta = document.createElement('div');
            meta.className = 'kape-notif-item-meta';
            meta.textContent = (order.meja === 'Tanpa Meja' ? 'Tanpa Meja' : 'Meja ' + order.meja) + ' · ' + order.waktu;

            item.appendChild(top);
            item.appendChild(meta);

            if (order.catatan) {
                const note = document.createElement('div');
                note.className = 'kape-notif-item-note';
                note.textContent = '"' + order.catatan + '"';
                item.appendChild(note);
            }

            notifList.appendChild(item);
        });
    }

    function renderOrders() {
        const orders = store.getOrders();
        ordersCount.textContent = orders.length + ' pesanan';
        renderNotifications(orders);

        ordersGrid.innerHTML = '';
        if (orders.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'kape-notif-empty';
            empty.style.gridColumn = '1 / -1';
            empty.textContent = 'Belum ada pesanan masuk. Buka tab /menu untuk mencoba memesan.';
            ordersGrid.appendChild(empty);
            return;
        }

        orders.forEach(function (order) {
            const card = document.createElement('article');
            card.className = 'kape-order-card' + (order.status === 'Baru' ? ' is-new' : '');

            const top = document.createElement('div');
            top.className = 'kape-order-top';
            const name = document.createElement('h3');
            name.className = 'kape-order-name';
            name.textContent = order.nama;
            const qty = document.createElement('span');
            qty.className = 'kape-order-qty';
            qty.textContent = 'x' + order.qty;
            top.appendChild(name);
            top.appendChild(qty);

            const meta = document.createElement('div');
            meta.className = 'kape-order-meta';
            const mejaText = order.meja === 'Tanpa Meja' ? 'Tanpa Meja' : 'Meja ' + order.meja;
            meta.textContent = mejaText + ' · ' + order.waktu + ' · ' + store.formatRupiah(order.harga_total);

            card.appendChild(top);
            card.appendChild(meta);

            if (order.catatan) {
                const note = document.createElement('p');
                note.className = 'kape-order-note';
                note.textContent = 'Catatan: ' + order.catatan;
                card.appendChild(note);
            }

            const controls = document.createElement('div');
            controls.className = 'kape-order-controls';

            const statusSelect = document.createElement('select');
            statusSelect.className = 'kape-select';
            statusSelect.style.maxWidth = '150px';
            statusSelect.setAttribute('aria-label', 'Status pesanan ' + order.nama);
            store.ORDER_STATUSES.forEach(function (st) {
                const opt = document.createElement('option');
                opt.value = st;
                opt.textContent = st;
                if (st === order.status) opt.selected = true;
                statusSelect.appendChild(opt);
            });
            statusSelect.addEventListener('change', function () {
                store.updateOrderStatus(order.id, statusSelect.value);
                showToast('Status pesanan diubah ke ' + statusSelect.value);
            });

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'kape-btn kape-btn--danger';
            delBtn.textContent = 'Hapus';
            delBtn.addEventListener('click', function () {
                store.deleteOrder(order.id);
                showToast('Pesanan dihapus');
            });

            controls.appendChild(statusSelect);
            controls.appendChild(delBtn);
            card.appendChild(controls);

            ordersGrid.appendChild(card);
        });
    }

    function resetForm() {
        editIdInput.value = '';
        menuForm.reset();
        ratingInput.value = '4.7';
        statusInput.value = 'Tersedia';
        submitBtn.textContent = 'Tambah Menu';
        cancelBtn.hidden = true;
    }

    function startEdit(menu) {
        editIdInput.value = String(menu.id);
        namaInput.value = menu.nama;
        kategoriInput.value = menu.kategori;
        hargaInput.value = String(menu.harga);
        ratingInput.value = String(menu.rating);
        statusInput.value = menu.status;
        gambarInput.value = menu.gambar;
        deskripsiInput.value = menu.deskripsi || '';
        favoriteInput.checked = Boolean(menu.is_favorite);
        submitBtn.textContent = 'Simpan Perubahan';
        cancelBtn.hidden = false;
        menuForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function renderMenus() {
        const menus = store.getMenus();
        menusCount.textContent = menus.length + ' menu';
        menusTbody.innerHTML = '';

        menus.forEach(function (menu) {
            const tr = document.createElement('tr');

            const tdImg = document.createElement('td');
            const img = document.createElement('img');
            img.className = 'kape-thumb';
            img.src = menu.gambar || '/asset/images.jpeg';
            img.alt = menu.nama;
            img.width = 44;
            img.height = 44;
            img.loading = 'lazy';
            tdImg.appendChild(img);

            const tdName = document.createElement('td');
            const strong = document.createElement('strong');
            strong.textContent = menu.nama;
            tdName.appendChild(strong);
            if (menu.is_favorite) {
                const fav = document.createElement('span');
                fav.style.cssText = 'display:block;font-size:11px;color:#E88D58;font-weight:700;';
                fav.textContent = 'Favorit';
                tdName.appendChild(fav);
            }

            const tdCat = document.createElement('td');
            tdCat.textContent = menu.kategori;

            const tdPrice = document.createElement('td');
            tdPrice.textContent = store.formatRupiah(menu.harga);

            const tdRating = document.createElement('td');
            tdRating.textContent = '★ ' + Number(menu.rating || 4.7).toFixed(1);

            const tdStatus = document.createElement('td');
            tdStatus.textContent = menu.status;

            const tdActions = document.createElement('td');
            const actionsWrap = document.createElement('div');
            actionsWrap.className = 'kape-row-actions';

            const editBtn = document.createElement('button');
            editBtn.type = 'button';
            editBtn.className = 'kape-btn kape-btn--soft';
            editBtn.textContent = 'Edit';
            editBtn.addEventListener('click', function () { startEdit(menu); });

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'kape-btn kape-btn--danger';
            delBtn.textContent = 'Hapus';
            delBtn.addEventListener('click', function () {
                if (!window.confirm('Hapus menu "' + menu.nama + '"?')) return;
                store.deleteMenu(menu.id);
                if (Number(editIdInput.value) === Number(menu.id)) {
                    resetForm();
                }
                showToast('Menu dihapus');
            });

            actionsWrap.appendChild(editBtn);
            actionsWrap.appendChild(delBtn);
            tdActions.appendChild(actionsWrap);

            tr.appendChild(tdImg);
            tr.appendChild(tdName);
            tr.appendChild(tdCat);
            tr.appendChild(tdPrice);
            tr.appendChild(tdRating);
            tr.appendChild(tdStatus);
            tr.appendChild(tdActions);
            menusTbody.appendChild(tr);
        });
    }

    function renderAll() {
        renderOrders();
        renderMenus();
    }

    menuForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const payload = {
            nama: namaInput.value,
            kategori: kategoriInput.value,
            harga: hargaInput.value,
            rating: ratingInput.value,
            status: statusInput.value,
            gambar: gambarInput.value,
            deskripsi: deskripsiInput.value,
            is_favorite: favoriteInput.checked,
        };

        if (!payload.nama.trim()) return;

        if (editIdInput.value) {
            store.updateMenu(Number(editIdInput.value), payload);
            showToast('Menu berhasil diperbarui');
        } else {
            store.addMenu(payload);
            showToast('Menu baru ditambahkan');
        }
        resetForm();
    });

    cancelBtn.addEventListener('click', resetForm);

    resetBtn.addEventListener('click', function () {
        if (!window.confirm('Reset semua pesanan dan kembalikan 26 menu default?')) return;
        store.resetDemo();
        resetForm();
        showToast('Data demo direset ke default');
    });

    bellBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const willOpen = notifPanel.hidden;
        notifPanel.hidden = !willOpen;
        bellBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
        if (!notifPanel.hidden && !notifPanel.contains(e.target) && !bellBtn.contains(e.target)) {
            notifPanel.hidden = true;
            bellBtn.setAttribute('aria-expanded', 'false');
        }
    });

    store.subscribe(renderAll);

    populateImageOptions();
    store.init().then(renderAll);
})();
