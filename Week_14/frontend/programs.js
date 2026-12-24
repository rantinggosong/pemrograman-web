const API_BASE_URL = 'http://localhost:8000/api';
const STORAGE_BASE_URL = 'http://localhost:8000/storage';
const TOKEN_KEY = 'jwt_access_token';

const currentOriginEl = document.getElementById('current-origin');
const authBadgeEl = document.getElementById('auth-badge');
const logoutBtn = document.getElementById('btn-logout');
const alertBoxEl = document.getElementById('alert-box');

const loginForm = document.getElementById('login-form');
const programForm = document.getElementById('program-form');
const formTitleEl = document.getElementById('form-title');
const cancelEditBtn = document.getElementById('btn-cancel-edit');
const submitProgramBtn = document.getElementById('btn-submit-program');
const refreshBtn = document.getElementById('btn-refresh');

const programIdInput = document.getElementById('program-id');
const programNameInput = document.getElementById('program-name');
const programDescInput = document.getElementById('program-description');
const programImageInput = document.getElementById('program-image');
const programListEl = document.getElementById('program-list');

currentOriginEl.textContent = window.location.origin;

function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

function setToken(token) {
    if (token) {
        localStorage.setItem(TOKEN_KEY, token);
    } else {
        localStorage.removeItem(TOKEN_KEY);
    }
    updateAuthUI();
}

function updateAuthUI() {
    const hasToken = Boolean(getToken());
    if (hasToken) {
        authBadgeEl.textContent = 'JWT Aktif';
        authBadgeEl.className = 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800';
        logoutBtn.classList.remove('hidden');
    } else {
        authBadgeEl.textContent = 'Belum Login';
        authBadgeEl.className = 'px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800';
        logoutBtn.classList.add('hidden');
    }
}

function showAlert(message, type = 'success') {
    alertBoxEl.classList.remove('hidden', 'bg-emerald-50', 'border-emerald-300', 'text-emerald-800', 'bg-red-50', 'border-red-300', 'text-red-800');
    if (type === 'error') {
        alertBoxEl.classList.add('bg-red-50', 'border-red-300', 'text-red-800');
    } else {
        alertBoxEl.classList.add('bg-emerald-50', 'border-emerald-300', 'text-emerald-800');
    }
    alertBoxEl.textContent = message;
}

function extractErrorMessage(data, fallback) {
    if (data?.errors) {
        return Object.values(data.errors).flat().join(' ');
    }
    return data?.message || fallback;
}

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    }[ch]));
}

// Task 02: Consume GET /api/programs & render secara dinamis
async function fetchPrograms() {
    const token = getToken();
    if (!token) {
        programListEl.innerHTML = '<p class="text-sm text-slate-500 col-span-full">Silakan login terlebih dahulu untuk memuat daftar program.</p>';
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/programs`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });

        const data = await response.json();

        if (!response.ok) {
            if (response.status === 401) {
                setToken(null);
            }
            showAlert(extractErrorMessage(data, 'Gagal mengambil daftar program.'), 'error');
            return;
        }

        renderProgramList(data.data || []);
    } catch (error) {
        showAlert(`Error jaringan / CORS: ${error.message}`, 'error');
    }
}

function renderProgramList(programs) {
    if (!programs.length) {
        programListEl.innerHTML = '<p class="text-sm text-slate-500 col-span-full">Belum ada data program di database.</p>';
        return;
    }

    programListEl.innerHTML = programs.map((item) => {
        const imageHtml = item.image
            ? `<img src="${STORAGE_BASE_URL}/${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" width="400" height="160" loading="lazy" decoding="async" class="w-full h-40 object-cover rounded-lg mb-3 bg-slate-100">`
            : `<div class="w-full h-40 rounded-lg mb-3 bg-slate-100 flex items-center justify-center text-xs text-slate-400">Tidak ada gambar</div>`;

        return `
            <article class="border border-slate-200 rounded-xl p-4 flex flex-col justify-between bg-slate-50/60">
                <div>
                    ${imageHtml}
                    <div class="flex items-center justify-between gap-2 mb-1">
                        <h3 class="font-bold text-slate-900">${escapeHTML(item.name)}</h3>
                        <span class="text-xs font-semibold text-slate-400">#${item.id}</span>
                    </div>
                    <p class="text-xs text-slate-600 mb-4">${escapeHTML(item.description || 'Tidak ada deskripsi.')}</p>
                </div>
                <div class="flex gap-2 pt-2 border-t border-slate-200">
                    <button type="button" data-action="edit" data-id="${item.id}" data-name="${escapeHTML(item.name)}" data-description="${escapeHTML(item.description || '')}"
                        class="flex-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition">
                        Edit
                    </button>
                    <button type="button" data-action="delete" data-id="${item.id}"
                        class="flex-1 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition">
                        Hapus
                    </button>
                </div>
            </article>
        `;
    }).join('');
}

// Login JWT
loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (!response.ok) {
            showAlert(extractErrorMessage(data, 'Login gagal.'), 'error');
            return;
        }

        setToken(data.access_token);
        showAlert('Login berhasil! Token JWT aktif dan siap mengakses API.');
        await fetchPrograms();
    } catch (error) {
        showAlert(`Error jaringan / CORS: ${error.message}`, 'error');
    }
});

logoutBtn.addEventListener('click', () => {
    setToken(null);
    resetProgramForm();
    fetchPrograms();
    showAlert('Logout berhasil. Token JWT dihapus.');
});

// Task 03: Create (POST) & Update (PUT)
programForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const token = getToken();
    if (!token) {
        showAlert('Silakan login terlebih dahulu sebelum menambah atau mengubah data.', 'error');
        return;
    }

    const id = programIdInput.value;
    const name = programNameInput.value.trim();
    const description = programDescInput.value.trim();
    const imageFile = programImageInput.files[0];

    try {
        let response;

        if (!id) {
            // CREATE: POST /api/programs (gunakan FormData agar mendukung upload gambar opsional)
            const formData = new FormData();
            formData.append('name', name);
            if (description) formData.append('description', description);
            if (imageFile) formData.append('image', imageFile);

            response = await fetch(`${API_BASE_URL}/programs`, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: formData,
            });
        } else if (imageFile) {
            // UPDATE dengan file baru: gunakan POST + _method=PUT agar PHP mem-parsing multipart
            const formData = new FormData();
            formData.append('_method', 'PUT');
            formData.append('name', name);
            if (description) formData.append('description', description);
            formData.append('image', imageFile);

            response = await fetch(`${API_BASE_URL}/programs/${id}`, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: formData,
            });
        } else {
            // UPDATE teks saja: PUT /api/programs/{id} dengan JSON
            response = await fetch(`${API_BASE_URL}/programs/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({ name, description }),
            });
        }

        const data = await response.json();

        if (!response.ok) {
            showAlert(extractErrorMessage(data, 'Operasi gagal.'), 'error');
            return;
        }

        showAlert(id ? 'Program berhasil diperbarui.' : 'Program baru berhasil ditambahkan.');
        resetProgramForm();
        await fetchPrograms();
    } catch (error) {
        showAlert(`Error jaringan / CORS: ${error.message}`, 'error');
    }
});

// Task 03: Event Delegation untuk Edit & Delete (DELETE /api/programs/{id})
programListEl.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const action = button.dataset.action;
    const id = button.dataset.id;

    if (action === 'edit') {
        programIdInput.value = id;
        programNameInput.value = button.dataset.name;
        programDescInput.value = button.dataset.description;
        programImageInput.value = '';
        formTitleEl.textContent = `2. Edit Program #${id} (PUT /api/programs/${id})`;
        submitProgramBtn.textContent = 'Perbarui Program';
        cancelEditBtn.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    if (action === 'delete') {
        const token = getToken();
        if (!token) {
            showAlert('Silakan login terlebih dahulu.', 'error');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/programs/${id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
            });

            const data = await response.json();

            if (!response.ok) {
                showAlert(extractErrorMessage(data, 'Gagal menghapus program.'), 'error');
                return;
            }

            showAlert(data.message || 'Program berhasil dihapus.');
            await fetchPrograms();
        } catch (error) {
            showAlert(`Error jaringan / CORS: ${error.message}`, 'error');
        }
    }
});

function resetProgramForm() {
    programIdInput.value = '';
    programForm.reset();
    formTitleEl.textContent = '2. Tambah Program (POST /api/programs)';
    submitProgramBtn.textContent = 'Simpan Program';
    cancelEditBtn.classList.add('hidden');
}

cancelEditBtn.addEventListener('click', resetProgramForm);
refreshBtn.addEventListener('click', fetchPrograms);

updateAuthUI();
if (getToken()) {
    fetchPrograms();
}
