/* ═══════════════════════════════════════════
   FEILEZ_ON — Portfolio Gallery Module
   ═══════════════════════════════════════════ */

const tattooData = [
    { src: '/IMG/photo76.jpg', category: 'realismo', title: 'Tatuaje 1' },
    { src: '/IMG/photo77.jpg', category: 'blackwork', title: 'Tatuaje 2' },
    { src: '/IMG/photo80.jpg', category: 'minimalista', title: 'Tatuaje 3' },
    { src: '/IMG/photo82.jpg', category: 'personalizado', title: 'Tatuaje 4' },
    { src: '/IMG/photo84.jpg', category: 'realismo', title: 'Tatuaje 5' },
    { src: '/IMG/photo86.jpg', category: 'blackwork', title: 'Tatuaje 6' },
    { src: '/IMG/photo88.jpg', category: 'minimalista', title: 'Tatuaje 7' },
    { src: '/IMG/photo89.jpg', category: 'personalizado', title: 'Tatuaje 8' },
    { src: '/IMG/photo91.jpg', category: 'realismo', title: 'Tatuaje 9' },
    { src: '/IMG/photo99.jpg', category: 'personalizado', title: 'Tatuaje 12' },
    { src: '/IMG/photo100.jpg', category: 'realismo', title: 'Tatuaje 13' },
    { src: '/IMG/photo102.jpg', category: 'blackwork', title: 'Tatuaje 14' },
    { src: '/IMG/photo105.jpg', category: 'minimalista', title: 'Tatuaje 15' },
    { src: '/IMG/photo107.jpg', category: 'personalizado', title: 'Tatuaje 16' },
    { src: '/IMG/photo108.jpg', category: 'realismo', title: 'Tatuaje 17' },
    { src: '/IMG/photo112.jpg', category: 'minimalista', title: 'Tatuaje 19' },
    { src: '/IMG/photo115.jpg', category: 'personalizado', title: 'Tatuaje 20' },
    { src: '/IMG/photo117.jpg', category: 'realismo', title: 'Tatuaje 21' },
    { src: '/IMG/photo119.jpg', category: 'blackwork', title: 'Tatuaje 22' },
    { src: '/IMG/photo123.jpg', category: 'personalizado', title: 'Tatuaje 24' },
    { src: '/IMG/photo120.jpg', category: 'realismo', title: 'Tatuaje 26' },
    { src: '/IMG/photo122.jpg', category: 'blackwork', title: 'Tatuaje 28' }
];

let currentFilter = 'all';
let lightboxImages = [];
let lightboxIndex = 0;

export function initPortfolio() {
    const grid = document.getElementById('portfolio-grid');
    const filters = document.getElementById('portfolio-filters');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    if (!grid) return;

    function renderGallery(filter = 'all') {
        const filtered = filter === 'all' ? tattooData : tattooData.filter(t => t.category === filter);
        lightboxImages = filtered;

        grid.innerHTML = '';

        filtered.forEach((tattoo, index) => {
            const item = document.createElement('div');
            item.className = 'portfolio-item reveal';
            item.style.animationDelay = `${(index % 8) * 60}ms`;
            item.innerHTML = `
        <img src="${tattoo.src}" alt="${tattoo.title}" loading="lazy">
        <div class="item-overlay">
          <div class="zoom-icon">🔍</div>
        </div>
      `;

            item.addEventListener('click', () => openLightbox(index));

            // Trigger reveal after a small delay
            setTimeout(() => item.classList.add('revealed'), 50 + (index % 8) * 60);

            grid.appendChild(item);
        });
    }

    // Filter buttons
    filters.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;

        filters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentFilter = btn.dataset.filter;
        renderGallery(currentFilter);
    });

    // Lightbox
    function openLightbox(index) {
        lightboxIndex = index;
        lightboxImg.src = lightboxImages[index].src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function navigateLightbox(direction) {
        lightboxIndex = (lightboxIndex + direction + lightboxImages.length) % lightboxImages.length;
        lightboxImg.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.9)';
        setTimeout(() => {
            lightboxImg.src = lightboxImages[lightboxIndex].src;
            lightboxImg.style.opacity = '1';
            lightboxImg.style.transform = 'scale(1)';
        }, 200);
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    lightboxNext.addEventListener('click', () => navigateLightbox(1));

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });

    // Initial render
    renderGallery();
}
