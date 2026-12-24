(function (global) {
    'use strict';

    const KEYS = {
        MENUS: 'kape_demo_menus',
        ORDERS: 'kape_demo_orders',
        BOOT_ID: 'kape_boot_id',
        PING: 'kape_demo_sync_ping',
    };

    const CHANNEL_NAME = 'kape_demo';
    const CATEGORIES = ['Minuman', 'Makanan', 'Snack'];
    const STATUS_OPTIONS = ['Tersedia', 'Best Seller', 'Promo', 'Habis'];
    const ORDER_STATUSES = ['Baru', 'Diproses', 'Selesai'];

    const LOCAL_IMAGES = [
        { label: 'White Coffie', path: '/asset/white coffie.jpeg' },
        { label: 'Americano', path: '/asset/images.jpeg' },
        { label: 'Espresso', path: '/asset/Espresso.jpeg' },
        { label: 'Latte Art', path: '/asset/Latte Art.jpeg' },
        { label: 'Mocha', path: '/asset/Mocha.jpeg' },
        { label: 'Macchiato', path: '/asset/Macchiato.jpeg' },
        { label: 'Cold Brew', path: '/asset/Cold Brew.jpeg' },
        { label: 'Affogato', path: '/asset/Affogato.jpeg' },
        { label: 'Matcha Latte', path: '/asset/Matcha Latte.jpeg' },
        { label: 'Lemon Iced Tea', path: '/asset/Lemon Iced Tea.jpeg' },
        { label: 'Nasi Goreng', path: '/asset/nasi.jpeg' },
        { label: 'Mie Tek-Tek', path: '/asset/Mie Tek-Tek Goreng.jpeg' },
        { label: 'Ayam Bakar', path: '/asset/Ayam Bakar Taliwang.jpeg' },
        { label: 'Ikan Bakar', path: '/asset/Ikan Bakar Jimbaran.jpg' },
        { label: 'French Fries', path: '/asset/French Fries.jpeg' },
        { label: 'Onion Rings', path: '/asset/Onion Rings.jpeg' },
        { label: 'Mozzarella Sticks', path: '/asset/Mozzarella Sticks.jpeg' },
        { label: 'Buffalo Wings', path: '/asset/Buffalo Wings.jpeg' },
        { label: 'Spicy Wings', path: '/asset/Spicy Chicken Wings.jpeg' },
        { label: 'Caramel Popcorn', path: '/asset/Caramel Popcorn.jpeg' },
        { label: 'Churros Chocolate', path: '/asset/Churros Chocolate.jpeg' },
        { label: 'Glazed Donut', path: '/asset/Glazed Donut.jpeg' },
        { label: 'Salted Pretzel', path: '/asset/Salted Pretzel.jpeg' },
        { label: 'Garlic Bread', path: '/asset/Garlic Bread.jpeg' },
    ];

    const DEFAULT_MENUS = [
        {
            id: 1,
            nama: 'Latte Art',
            kategori: 'Minuman',
            harga: 28000,
            rating: 4.9,
            deskripsi: 'Susu steam lembut berpadu espresso pilihan dengan sentuhan seni barista.',
            status: 'Best Seller',
            is_favorite: true,
            gambar: '/asset/Latte Art.jpeg',
        },
        {
            id: 2,
            nama: 'Nasi Goreng Spesial',
            kategori: 'Makanan',
            harga: 35000,
            rating: 4.8,
            deskripsi: 'Nasi goreng rempah harum dilengkapi telur mata sapi dan ayam suwir gurih.',
            status: 'Best Seller',
            is_favorite: true,
            gambar: '/asset/nasi.jpeg',
        },
        {
            id: 3,
            nama: 'White Coffie',
            kategori: 'Minuman',
            harga: 25000,
            rating: 4.7,
            deskripsi: 'Perpaduan kopi lembut dengan susu creamy yang pas dinikmati kapan saja.',
            status: 'Best Seller',
            is_favorite: true,
            gambar: '/asset/white coffie.jpeg',
        },
        {
            id: 4,
            nama: 'Churros Chocolate',
            kategori: 'Snack',
            harga: 22000,
            rating: 4.8,
            deskripsi: 'Kudapan hangat bertabur gula kayu manis dengan cocolan cokelat kental.',
            status: 'Best Seller',
            is_favorite: true,
            gambar: '/asset/Churros Chocolate.jpeg',
        },
        {
            id: 5,
            nama: 'Americano',
            kategori: 'Minuman',
            harga: 20000,
            rating: 4.6,
            deskripsi: 'Espresso murni dengan air panas menghasilkan rasa klasik yang tegas.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/images.jpeg',
        },
        {
            id: 6,
            nama: 'Espresso',
            kategori: 'Minuman',
            harga: 18000,
            rating: 4.5,
            deskripsi: 'Ekstraksi kopi murni beraroma pekat dengan crema tebal keemasan.',
            status: 'Promo',
            is_favorite: false,
            gambar: '/asset/Espresso.jpeg',
        },
        {
            id: 7,
            nama: 'Mocha',
            kategori: 'Minuman',
            harga: 30000,
            rating: 4.7,
            deskripsi: 'Harmoni cokelat pekat premium dan espresso hangat yang lembut.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/Mocha.jpeg',
        },
        {
            id: 8,
            nama: 'Macchiato',
            kategori: 'Minuman',
            harga: 26000,
            rating: 4.6,
            deskripsi: 'Espresso intens dengan sentuhan tipis busa susu lembut di permukaan.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/Macchiato.jpeg',
        },
        {
            id: 9,
            nama: 'Cold Brew',
            kategori: 'Minuman',
            harga: 22000,
            rating: 4.8,
            deskripsi: 'Seduhan dingin perlahan 12 jam dengan rasa manis alami rendah asam.',
            status: 'Best Seller',
            is_favorite: true,
            gambar: '/asset/Cold Brew.jpeg',
        },
        {
            id: 10,
            nama: 'Affogato',
            kategori: 'Minuman',
            harga: 35000,
            rating: 4.7,
            deskripsi: 'Es krim vanila lembut yang disiram espresso panas sesaat sebelum disajikan.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/Affogato.jpeg',
        },
        {
            id: 11,
            nama: 'Matcha Latte',
            kategori: 'Minuman',
            harga: 28000,
            rating: 4.8,
            deskripsi: 'Matcha Jepang otentik berpadu susu segar yang hangat dan menenangkan.',
            status: 'Promo',
            is_favorite: true,
            gambar: '/asset/Matcha Latte.jpeg',
        },
        {
            id: 12,
            nama: 'Lemon Iced Tea',
            kategori: 'Minuman',
            harga: 15000,
            rating: 4.5,
            deskripsi: 'Teh hitam dingin segar dengan perasan lemon asli pelepas dahaga.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/Lemon Iced Tea.jpeg',
        },
        {
            id: 13,
            nama: 'Mie Tek-Tek Goreng',
            kategori: 'Makanan',
            harga: 25000,
            rating: 4.6,
            deskripsi: 'Mie goreng tradisional berbumbu gurih khas angkringan malam.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/Mie Tek-Tek Goreng.jpeg',
        },
        {
            id: 14,
            nama: 'Ayam Bakar Taliwang',
            kategori: 'Makanan',
            harga: 40000,
            rating: 4.8,
            deskripsi: 'Ayam bakar berlumur bumbu pedas manis gurih khas Lombok.',
            status: 'Promo',
            is_favorite: false,
            gambar: '/asset/Ayam Bakar Taliwang.jpeg',
        },
        {
            id: 15,
            nama: 'Ikan Bakar Jimbaran',
            kategori: 'Makanan',
            harga: 50000,
            rating: 4.9,
            deskripsi: 'Ikan segar panggang dengan olesan bumbu rempah pesisir Bali.',
            status: 'Best Seller',
            is_favorite: false,
            gambar: '/asset/Ikan Bakar Jimbaran.jpg',
        },
        {
            id: 16,
            nama: 'Grilled Beef Steak',
            kategori: 'Makanan',
            harga: 85000,
            rating: 4.7,
            deskripsi: 'Daging sapi tenderloin panggang dengan saus lada hitam hangat.',
            status: 'Habis',
            is_favorite: false,
            gambar: '/asset/nasi.jpeg',
        },
        {
            id: 17,
            nama: 'French Fries',
            kategori: 'Snack',
            harga: 15000,
            rating: 4.5,
            deskripsi: 'Kentang goreng renyah keemasan dengan taburan garam laut halus.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/French Fries.jpeg',
        },
        {
            id: 18,
            nama: 'Onion Rings',
            kategori: 'Snack',
            harga: 18000,
            rating: 4.5,
            deskripsi: 'Cincin bawang bombay berbalut tepung krispi cocok dengan saus tartar.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/Onion Rings.jpeg',
        },
        {
            id: 19,
            nama: 'Mozzarella Sticks',
            kategori: 'Snack',
            harga: 25000,
            rating: 4.8,
            deskripsi: 'Stik keju mozzarella lumer di dalam, renyah keemasan di luar.',
            status: 'Best Seller',
            is_favorite: false,
            gambar: '/asset/Mozzarella Sticks.jpeg',
        },
        {
            id: 20,
            nama: 'Buffalo Wings',
            kategori: 'Snack',
            harga: 30000,
            rating: 4.6,
            deskripsi: 'Sayap ayam goreng renyah berbalut saus pedas asam gurih.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/Buffalo Wings.jpeg',
        },
        {
            id: 21,
            nama: 'Spicy Chicken Wings',
            kategori: 'Snack',
            harga: 32000,
            rating: 4.7,
            deskripsi: 'Sayap ayam pedas ekstra rempah nusantara yang menggugah selera.',
            status: 'Promo',
            is_favorite: false,
            gambar: '/asset/Spicy Chicken Wings.jpeg',
        },
        {
            id: 22,
            nama: 'Caramel Popcorn',
            kategori: 'Snack',
            harga: 12000,
            rating: 4.5,
            deskripsi: 'Popcorn renyah berbalut karamel manis legit untuk teman ngobrol.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/Caramel Popcorn.jpeg',
        },
        {
            id: 23,
            nama: 'Glazed Donut',
            kategori: 'Snack',
            harga: 10000,
            rating: 4.6,
            deskripsi: 'Donat empuk berlapiskan gula halus mengilap yang lumer di mulut.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/Glazed Donut.jpeg',
        },
        {
            id: 24,
            nama: 'Salted Pretzel',
            kategori: 'Snack',
            harga: 15000,
            rating: 4.5,
            deskripsi: 'Roti simpul hangat bertekstur kenyal dengan taburan garam kristal.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/Salted Pretzel.jpeg',
        },
        {
            id: 25,
            nama: 'Garlic Bread',
            kategori: 'Snack',
            harga: 18000,
            rating: 4.7,
            deskripsi: 'Roti baguette panggang renyah beroles mentega bawang putih dan peterseli.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/Garlic Bread.jpeg',
        },
        {
            id: 26,
            nama: 'Spaghetti Carbonara',
            kategori: 'Makanan',
            harga: 45000,
            rating: 4.7,
            deskripsi: 'Pasta creamy hangat dengan saus keju parmesan dan taburan lada hitam.',
            status: 'Tersedia',
            is_favorite: false,
            gambar: '/asset/nasi.jpeg',
        },
    ];

    const idrFormatter = new Intl.NumberFormat('id-ID');
    let channel = null;
    const listeners = new Set();

    try {
        if ('BroadcastChannel' in global) {
            channel = new BroadcastChannel(CHANNEL_NAME);
            channel.addEventListener('message', function () {
                notifyListeners();
            });
        }
    } catch (_) {
        channel = null;
    }

    global.addEventListener('storage', function (e) {
        if (e.key === KEYS.MENUS || e.key === KEYS.ORDERS || e.key === KEYS.PING || e.key === KEYS.BOOT_ID) {
            notifyListeners();
        }
    });

    function notifyListeners() {
        listeners.forEach(function (fn) {
            try {
                fn();
            } catch (_) {
                // ignore listener error
            }
        });
    }

    function broadcast(type) {
        try {
            localStorage.setItem(KEYS.PING, String(Date.now()) + '-' + Math.random().toString(36).slice(2, 6));
        } catch (_) {
            // ignore storage quota errors
        }
        if (channel) {
            try {
                channel.postMessage({ type: type || 'update', at: Date.now() });
            } catch (_) {
                // ignore channel errors
            }
        }
        notifyListeners();
    }

    function safeParse(raw, fallback) {
        try {
            const parsed = JSON.parse(raw);
            return parsed !== null && parsed !== undefined ? parsed : fallback;
        } catch (_) {
            return fallback;
        }
    }

    function cloneDefaults() {
        return DEFAULT_MENUS.map(function (m) {
            return Object.assign({}, m);
        });
    }

    function ensureSeeded() {
        const raw = localStorage.getItem(KEYS.MENUS);
        const menus = raw ? safeParse(raw, null) : null;
        if (!Array.isArray(menus) || menus.length === 0) {
            localStorage.setItem(KEYS.MENUS, JSON.stringify(cloneDefaults()));
        }
        if (!localStorage.getItem(KEYS.ORDERS)) {
            localStorage.setItem(KEYS.ORDERS, JSON.stringify([]));
        }
    }

    async function init() {
        ensureSeeded();
        try {
            const res = await fetch('/boot_id.txt', { cache: 'no-store' });
            if (res.ok) {
                const serverBootId = (await res.text()).trim();
                if (serverBootId) {
                    const localBootId = localStorage.getItem(KEYS.BOOT_ID);
                    if (localBootId !== serverBootId) {
                        localStorage.setItem(KEYS.ORDERS, JSON.stringify([]));
                        localStorage.setItem(KEYS.MENUS, JSON.stringify(cloneDefaults()));
                        localStorage.setItem(KEYS.BOOT_ID, serverBootId);
                        broadcast('boot-reset');
                    }
                }
            }
        } catch (_) {
            // /boot_id.txt optional when server started manually without run.bat
        }
        return true;
    }

    function getMenus() {
        ensureSeeded();
        const menus = safeParse(localStorage.getItem(KEYS.MENUS), cloneDefaults());
        return Array.isArray(menus) ? menus : cloneDefaults();
    }

    function saveMenus(menus) {
        localStorage.setItem(KEYS.MENUS, JSON.stringify(menus));
        broadcast('menus');
    }

    function addMenu(payload) {
        const menus = getMenus();
        const maxId = menus.reduce(function (acc, m) {
            return Math.max(acc, Number(m.id) || 0);
        }, 0);
        const menu = {
            id: maxId + 1,
            nama: String(payload.nama || '').trim(),
            kategori: CATEGORIES.includes(payload.kategori) ? payload.kategori : 'Minuman',
            harga: Math.max(0, Math.round(Number(payload.harga) || 0)),
            rating: Math.min(5, Math.max(1, Number(Number(payload.rating || 4.7).toFixed(1)))),
            deskripsi: String(payload.deskripsi || '').trim(),
            status: STATUS_OPTIONS.includes(payload.status) ? payload.status : 'Tersedia',
            is_favorite: Boolean(payload.is_favorite),
            gambar: String(payload.gambar || '/asset/images.jpeg').trim(),
        };
        menus.push(menu);
        saveMenus(menus);
        return menu;
    }

    function updateMenu(id, payload) {
        const menus = getMenus();
        const idx = menus.findIndex(function (m) {
            return Number(m.id) === Number(id);
        });
        if (idx === -1) return null;
        const current = menus[idx];
        menus[idx] = {
            id: current.id,
            nama: String(payload.nama ?? current.nama).trim(),
            kategori: CATEGORIES.includes(payload.kategori) ? payload.kategori : current.kategori,
            harga: Math.max(0, Math.round(Number(payload.harga ?? current.harga) || 0)),
            rating: Math.min(5, Math.max(1, Number(Number(payload.rating ?? current.rating).toFixed(1)))),
            deskripsi: String(payload.deskripsi ?? current.deskripsi).trim(),
            status: STATUS_OPTIONS.includes(payload.status) ? payload.status : current.status,
            is_favorite: payload.is_favorite !== undefined ? Boolean(payload.is_favorite) : Boolean(current.is_favorite),
            gambar: String(payload.gambar ?? current.gambar).trim() || '/asset/images.jpeg',
        };
        saveMenus(menus);
        return menus[idx];
    }

    function deleteMenu(id) {
        const menus = getMenus().filter(function (m) {
            return Number(m.id) !== Number(id);
        });
        saveMenus(menus);
    }

    function getOrders() {
        ensureSeeded();
        const orders = safeParse(localStorage.getItem(KEYS.ORDERS), []);
        return Array.isArray(orders) ? orders : [];
    }

    function saveOrders(orders) {
        localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
        broadcast('orders');
    }

    function addOrder(payload) {
        const orders = getOrders();
        const qty = Math.max(1, Math.floor(Number(payload.qty) || 1));
        const unitPrice = Math.max(0, Math.round(Number(payload.harga_satuan) || 0));
        const now = new Date();
        const order = {
            id: 'ORD-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 5).toUpperCase(),
            menu_id: Number(payload.menu_id) || 0,
            nama: String(payload.nama || '').trim(),
            kategori: String(payload.kategori || '').trim(),
            qty: qty,
            harga_satuan: unitPrice,
            harga_total: unitPrice * qty,
            catatan: String(payload.catatan || '').trim(),
            meja: String(payload.meja || 'Tanpa Meja').trim() || 'Tanpa Meja',
            status: 'Baru',
            waktu: now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            timestamp: now.getTime(),
        };
        orders.unshift(order);
        saveOrders(orders);
        return order;
    }

    function updateOrderStatus(id, status) {
        if (!ORDER_STATUSES.includes(status)) return null;
        const orders = getOrders();
        const idx = orders.findIndex(function (o) {
            return o.id === id;
        });
        if (idx === -1) return null;
        if (orders[idx].status !== status) {
            // Badge user muncul saat status jadi Diproses atau Selesai
            orders[idx].belum_dibaca = status !== 'Baru';
            orders[idx].bersih_user = false;
        }
        orders[idx].status = status;
        saveOrders(orders);
        return orders[idx];
    }

    function markOrdersRead(ids) {
        const orders = getOrders();
        let changed = false;
        orders.forEach(function (o) {
            if (o.belum_dibaca && ids.includes(o.id)) {
                o.belum_dibaca = false;
                changed = true;
            }
        });
        if (changed) saveOrders(orders);
    }

    // Hanya menyembunyikan dari panel notifikasi, pesanan tidak dihapus
    function clearNotifications(ids, field) {
        const orders = getOrders();
        orders.forEach(function (o) {
            if (ids.includes(o.id)) {
                o[field] = true;
                if (field === 'bersih_user') o.belum_dibaca = false;
            }
        });
        saveOrders(orders);
    }

    function deleteOrder(id) {
        const orders = getOrders().filter(function (o) {
            return o.id !== id;
        });
        saveOrders(orders);
    }

    function resetDemo() {
        localStorage.setItem(KEYS.ORDERS, JSON.stringify([]));
        localStorage.setItem(KEYS.MENUS, JSON.stringify(cloneDefaults()));
        broadcast('reset');
    }

    function getTableFromUrl() {
        try {
            const params = new URLSearchParams(global.location.search);
            const raw = (params.get('meja') || '').trim();
            if (!raw) return '';
            return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 12);
        } catch (_) {
            return '';
        }
    }

    function formatRupiah(amount) {
        return 'Rp ' + idrFormatter.format(Math.max(0, Math.round(Number(amount) || 0)));
    }

    function formatQty(qty) {
        const n = Math.max(1, Math.floor(Number(qty) || 1));
        return n < 10 ? '0' + n : String(n);
    }

    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function subscribe(fn) {
        if (typeof fn === 'function') {
            listeners.add(fn);
        }
        return function () {
            listeners.delete(fn);
        };
    }

    global.KapeDemoStore = {
        CATEGORIES: CATEGORIES,
        STATUS_OPTIONS: STATUS_OPTIONS,
        ORDER_STATUSES: ORDER_STATUSES,
        LOCAL_IMAGES: LOCAL_IMAGES,
        init: init,
        getMenus: getMenus,
        addMenu: addMenu,
        updateMenu: updateMenu,
        deleteMenu: deleteMenu,
        getOrders: getOrders,
        addOrder: addOrder,
        updateOrderStatus: updateOrderStatus,
        markOrdersRead: markOrdersRead,
        clearNotifications: clearNotifications,
        deleteOrder: deleteOrder,
        resetDemo: resetDemo,
        getTableFromUrl: getTableFromUrl,
        formatRupiah: formatRupiah,
        formatQty: formatQty,
        escapeHtml: escapeHtml,
        subscribe: subscribe,
    };
})(window);
