/* ═══════════════════════════════════════════
   FEILEZ_ON — Booking System Module
   ═══════════════════════════════════════════ */

export function initBooking() {
    let currentStep = 1;
    let bookingData = {
        style: '',
        name: '',
        whatsapp: '',
        email: '',
        size: '',
        location: '',
        date: '',
        time: '',
        idea: '',
        comments: '',
        file: null
    };

    const steps = document.querySelectorAll('.booking-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const progressLines = document.querySelectorAll('.progress-line');

    // ── Style selection ──
    const styleGrid = document.getElementById('style-grid');
    const step1Next = document.getElementById('step1-next');

    if (styleGrid) {
        styleGrid.addEventListener('click', (e) => {
            const option = e.target.closest('.style-option');
            if (!option) return;

            styleGrid.querySelectorAll('.style-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            bookingData.style = option.dataset.style;
            step1Next.disabled = false;
            step1Next.style.opacity = '1';
        });
    }

    // ── Date picker min ──
    const dateInput = document.getElementById('booking-date');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.min = tomorrow.toISOString().split('T')[0];
    }

    // ── Time slots ──
    const timeSlots = document.getElementById('time-slots');
    let selectedTime = '';

    if (timeSlots) {
        timeSlots.addEventListener('click', (e) => {
            const slot = e.target.closest('.time-slot');
            if (!slot || slot.classList.contains('disabled')) return;

            timeSlots.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
            slot.classList.add('selected');
            selectedTime = slot.dataset.time;
            bookingData.time = selectedTime;
        });
    }

    // ── File upload ──
    const fileInput = document.getElementById('booking-file');
    const uploadPreview = document.getElementById('upload-preview');

    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                bookingData.file = file;
                const reader = new FileReader();
                reader.onload = (ev) => {
                    uploadPreview.src = ev.target.result;
                    uploadPreview.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // ── Navigation ──
    function goToStep(step) {
        currentStep = step;

        steps.forEach(s => {
            s.classList.remove('active');
            if (parseInt(s.dataset.step) === step) {
                s.classList.add('active');
            }
        });

        progressSteps.forEach((ps, i) => {
            const stepNum = i + 1;
            ps.classList.remove('active', 'completed');
            if (stepNum === step) ps.classList.add('active');
            if (stepNum < step) ps.classList.add('completed');
        });

        progressLines.forEach((pl, i) => {
            pl.classList.toggle('active', i < step - 1);
        });
    }

    // Next buttons
    if (step1Next) {
        step1Next.addEventListener('click', () => {
            if (bookingData.style) goToStep(2);
        });
    }

    const step2Next = document.getElementById('step2-next');
    if (step2Next) {
        step2Next.addEventListener('click', () => {
            const name = document.getElementById('booking-name').value.trim();
            const whatsapp = document.getElementById('booking-whatsapp').value.trim();

            if (!name) {
                shakeField('booking-name');
                return;
            }
            if (!whatsapp) {
                shakeField('booking-whatsapp');
                return;
            }

            bookingData.name = name;
            bookingData.whatsapp = whatsapp;
            bookingData.email = document.getElementById('booking-email').value.trim();
            bookingData.size = document.getElementById('booking-size').value;
            bookingData.location = document.getElementById('booking-location').value;

            goToStep(3);
        });
    }

    const step3Next = document.getElementById('step3-next');
    if (step3Next) {
        step3Next.addEventListener('click', () => {
            const date = document.getElementById('booking-date').value;

            if (!date) {
                shakeField('booking-date');
                return;
            }
            if (!bookingData.time) {
                alert('Por favor selecciona una hora');
                return;
            }

            bookingData.date = date;
            goToStep(4);
        });
    }

    // Back buttons
    document.querySelectorAll('[data-prev]').forEach(btn => {
        btn.addEventListener('click', () => {
            goToStep(parseInt(btn.dataset.prev));
        });
    });

    // Submit
    const submitBtn = document.getElementById('submit-booking');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            bookingData.idea = document.getElementById('booking-idea').value.trim();
            bookingData.comments = document.getElementById('booking-comments').value.trim();

            // Save to localStorage
            const appointments = JSON.parse(localStorage.getItem('feilez_appointments') || '[]');
            const appointment = {
                id: Date.now(),
                ...bookingData,
                file: bookingData.file ? bookingData.file.name : null,
                status: 'pendiente',
                createdAt: new Date().toISOString()
            };
            appointments.push(appointment);
            localStorage.setItem('feilez_appointments', JSON.stringify(appointments));

            // Show confirmation
            showConfirmation(appointment);
        });
    }

    function showConfirmation(data) {
        const modal = document.getElementById('confirmation-modal');
        const details = document.getElementById('confirmation-details');

        const dateFormatted = new Date(data.date + 'T00:00:00').toLocaleDateString('es-ES', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        });

        details.innerHTML = `
      <p><strong>Nombre:</strong> <span>${data.name}</span></p>
      <p><strong>Estilo:</strong> <span>${data.style}</span></p>
      <p><strong>Fecha:</strong> <span>${dateFormatted}</span></p>
      <p><strong>Hora:</strong> <span>${data.time}</span></p>
      ${data.size ? `<p><strong>Tamaño:</strong> <span>${data.size}</span></p>` : ''}
      ${data.location ? `<p><strong>Ubicación:</strong> <span>${data.location}</span></p>` : ''}
    `;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close confirmation
    const closeConfirmation = document.getElementById('close-confirmation');
    if (closeConfirmation) {
        closeConfirmation.addEventListener('click', () => {
            document.getElementById('confirmation-modal').classList.remove('active');
            document.body.style.overflow = '';
            // Reset form
            resetBookingForm();
        });
    }

    function resetBookingForm() {
        bookingData = { style: '', name: '', whatsapp: '', email: '', size: '', location: '', date: '', time: '', idea: '', comments: '', file: null };
        document.querySelectorAll('.booking-step input, .booking-step textarea, .booking-step select').forEach(el => {
            el.value = '';
        });
        document.querySelectorAll('.style-option').forEach(o => o.classList.remove('selected'));
        document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
        if (uploadPreview) uploadPreview.style.display = 'none';
        if (step1Next) { step1Next.disabled = true; step1Next.style.opacity = '0.5'; }
        goToStep(1);
    }

    function shakeField(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.style.borderColor = '#ff4444';
        el.style.animation = 'glitchText 0.3s';
        setTimeout(() => {
            el.style.borderColor = '';
            el.style.animation = '';
        }, 600);
        el.focus();
    }
}
