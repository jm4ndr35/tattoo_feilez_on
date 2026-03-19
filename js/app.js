/* ═══════════════════════════════════════════
   FEILEZ_ON — Main App Entry Point
   ═══════════════════════════════════════════ */

import { initHero } from './hero.js';
import { initNavbar } from './navbar.js';
import { initPortfolio } from './portfolio.js';
import { initBooking } from './booking.js';
import { initTestimonials } from './testimonials.js';
import { initChatbot } from './chatbot.js';

// ── Loading Screen ──
function hideLoadingScreen() {
    const loader = document.getElementById('loading-screen');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => loader.remove(), 800);
        }, 1500);
    }
}

// ── Custom Cursor ──
function initCursor() {
    const cursor = document.getElementById('custom-cursor');
    const dot = document.getElementById('cursor-dot');

    if (!cursor || !dot || 'ontouchstart' in window) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX - 3 + 'px';
        dot.style.top = mouseY - 3 + 'px';
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .portfolio-item, .featured-card, .style-option, .time-slot, .filter-btn, .chat-option');
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('active'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });
}

// ── Scroll Reveal ──
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    });

    reveals.forEach(el => observer.observe(el));
}

// ── Smooth Scroll for anchor links ──
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });
}

// ── Parallax effect on hero ──
function initParallax() {
    const heroContent = document.querySelector('.hero-content');
    if (!heroContent) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrollY / window.innerHeight);
        }
    });
}

// ── Initialize Everything ──
document.addEventListener('DOMContentLoaded', () => {
    hideLoadingScreen();
    initHero();
    initNavbar();
    initPortfolio();
    initBooking();
    initTestimonials();
    initChatbot();
    initCursor();
    initScrollReveal();
    initSmoothScroll();
    initParallax();
});
