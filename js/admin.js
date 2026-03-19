/* ═══════════════════════════════════════════
   FEILEZ_ON — Admin Panel JavaScript
   ═══════════════════════════════════════════ */

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'feilez2026';

// ── Login ──
const loginScreen = document.getElementById('admin-login');
const dashboard = document.getElementById('admin-dashboard');
const loginBtn = document.getElementById('admin-login-btn');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('admin-logout');

// Check session
if (sessionStorage.getItem('feilez_admin')) {
    showDashboard();
}

loginBtn?.addEventListener('click', () => {
    const user = document.getElementById('admin-user').value.trim();
    const pass = document.getElementById('admin-pass').value;

    if (user === ADMIN_USER && pass === ADMIN_PASS) {
        sessionStorage.setItem('feilez_admin', 'true');
        showDashboard();
    } else {
        loginError.style.display = 'block';
        setTimeout(() => loginError.style.display = 'none', 3000);
    }
});

// Enter key to login
document.getElementById('admin-pass')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') loginBtn.click();
});

logoutBtn?.addEventListener('click', () => {
    sessionStorage.removeItem('feilez_admin');
    location.reload();
});

function showDashboard() {
    loginScreen.style.display = 'none';
    dashboard.style.display = 'block';
    loadAppointments();
    loadGallery();
}

// ── Tabs ──
const tabs = document.querySelectorAll('.admin-tab');
const panels = document.querySelectorAll('.admin-panel');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`panel-${tab.dataset.tab}`).classList.add('active');
    });
});

// ── Appointments ──
function loadAppointments(filterStatus = 'all') {
    const list = document.getElementById('appointments-list');
    const appointments = JSON.parse(localStorage.getItem('feilez_appointments') || '[]');

    const filtered = filterStatus === 'all'
        ? appointments
        : appointments.filter(a => a.status === filterStatus);

    if (filtered.length === 0) {
        list.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:var(--space-2xl);">No hay citas ${filterStatus === 'all' ? '' : filterStatus + 's'} aún.</p>`;
        return;
    }

    // Sort by date descending
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    list.innerHTML = filtered.map(apt => {
        const dateStr = apt.date ? new Date(apt.date + 'T00:00:00').toLocaleDateString('es-ES', {
            weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
        }) : 'Sin fecha';

        return `
      <div class="appointment-card" data-id="${apt.id}">
        <div class="appointment-info">
          <h4>${apt.name} <span class="status-badge status-${apt.status}">${apt.status}</span></h4>
          <p><strong>Estilo:</strong> ${apt.style}</p>
          ${apt.idea ? `<p><strong>Idea:</strong> ${apt.idea}</p>` : ''}
          <div class="appointment-meta">
            <span>📅 ${dateStr}</span>
            <span>⏰ ${apt.time || 'Sin hora'}</span>
            <span>📱 ${apt.whatsapp}</span>
            ${apt.size ? `<span>📐 ${apt.size}</span>` : ''}
            ${apt.location ? `<span>📍 ${apt.location}</span>` : ''}
          </div>
        </div>
        <div class="appointment-actions">
          ${apt.status === 'pendiente' ? `
            <button class="action-btn confirm" onclick="updateStatus(${apt.id}, 'confirmada')">✓ Confirmar</button>
            <button class="action-btn cancel" onclick="updateStatus(${apt.id}, 'cancelada')">✗ Cancelar</button>
          ` : ''}
          ${apt.status === 'confirmada' ? `
            <button class="action-btn complete" onclick="updateStatus(${apt.id}, 'completada')">✓ Completar</button>
            <button class="action-btn cancel" onclick="updateStatus(${apt.id}, 'cancelada')">✗ Cancelar</button>
          ` : ''}
          <button class="action-btn cancel" onclick="deleteAppointment(${apt.id})">🗑 Eliminar</button>
        </div>
      </div>
    `;
    }).join('');
}

// Global functions for inline handlers
window.updateStatus = function (id, status) {
    const appointments = JSON.parse(localStorage.getItem('feilez_appointments') || '[]');
    const apt = appointments.find(a => a.id === id);
    if (apt) {
        apt.status = status;
        localStorage.setItem('feilez_appointments', JSON.stringify(appointments));
        loadAppointments(document.getElementById('filter-status').value);
    }
};

window.deleteAppointment = function (id) {
    if (!confirm('¿Eliminar esta cita?')) return;
    let appointments = JSON.parse(localStorage.getItem('feilez_appointments') || '[]');
    appointments = appointments.filter(a => a.id !== id);
    localStorage.setItem('feilez_appointments', JSON.stringify(appointments));
    loadAppointments(document.getElementById('filter-status').value);
};

// Filter
document.getElementById('filter-status')?.addEventListener('change', (e) => {
    loadAppointments(e.target.value);
});

// ── Gallery Management ──
const galleryImages = [
    './IMG/photo_4994886424125443075_y.jpg',
    './IMG/photo_4994886424125443076_y.jpg',
    './IMG/photo_4994886424125443077_y.jpg',
    './IMG/photo_4994886424125443078_y.jpg',
    './IMG/photo_4994886424125443079_y.jpg',
    './IMG/photo_4994886424125443080_y.jpg',
    './IMG/photo_4994886424125443081_y.jpg',
    './IMG/photo_4994886424125443082_y.jpg',
    './IMG/photo_4994886424125443083_y.jpg',
    './IMG/photo_4994886424125443084_y.jpg',
    './IMG/photo_4994886424125443085_y.jpg',
    './IMG/photo_4994886424125443086_y.jpg',
    './IMG/photo_4994886424125443087_y.jpg',
    './IMG/photo_4994886424125443088_y.jpg',
    './IMG/photo_4994886424125443089_y.jpg',
    './IMG/photo_4994886424125443090_y.jpg',
];

function loadGallery() {
    const grid = document.getElementById('admin-gallery-grid');
    if (!grid) return;

    const customImages = JSON.parse(localStorage.getItem('feilez_gallery') || '[]');
    const allImages = [...galleryImages, ...customImages];

    grid.innerHTML = allImages.map((src, i) => `
    <div class="admin-gallery-item">
      <img src="${src}" alt="Tatuaje ${i + 1}" loading="lazy">
      ${i >= galleryImages.length ? `<button class="delete-btn" onclick="removeGalleryImage(${i - galleryImages.length})">✕</button>` : ''}
    </div>
  `).join('');
}

window.removeGalleryImage = function (index) {
    if (!confirm('¿Eliminar esta imagen?')) return;
    const images = JSON.parse(localStorage.getItem('feilez_gallery') || '[]');
    images.splice(index, 1);
    localStorage.setItem('feilez_gallery', JSON.stringify(images));
    loadGallery();
};

// Add photo button
document.getElementById('add-photo-btn')?.addEventListener('click', () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    input.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        const images = JSON.parse(localStorage.getItem('feilez_gallery') || '[]');

        files.forEach(file => {
            const reader = new FileReader();
            reader.onload = (ev) => {
                images.push(ev.target.result);
                localStorage.setItem('feilez_gallery', JSON.stringify(images));
                loadGallery();
            };
            reader.readAsDataURL(file);
        });
    });
    input.click();
});

// ── Schedule ──
document.getElementById('save-schedule')?.addEventListener('click', () => {
    const days = document.querySelectorAll('.schedule-day');
    const schedule = {};

    days.forEach(day => {
        const dayName = day.dataset.day;
        const enabled = day.querySelector('input[type="checkbox"]').checked;
        const times = day.querySelectorAll('input[type="time"]');

        schedule[dayName] = {
            enabled,
            start: times[0].value,
            end: times[1].value
        };
    });

    localStorage.setItem('feilez_schedule', JSON.stringify(schedule));
    alert('✅ Horarios guardados correctamente');
});

// Toggle time inputs based on checkbox
document.querySelectorAll('.schedule-day input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
        const timeInputs = cb.closest('.schedule-day').querySelectorAll('input[type="time"]');
        timeInputs.forEach(input => input.disabled = !cb.checked);
    });
});
