/* ===== NAV: Scroll effect ===== */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ===== NAV: Mobile menu ===== */
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ===== SMOOTH SCROLL for nav links ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===== GALLERY: Filter ===== */
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

/* ===== LIGHTBOX ===== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxPlaceholder = document.getElementById('lightboxPlaceholder');
const lightboxNum = document.getElementById('lightboxNum');
const lightboxLabel = document.getElementById('lightboxLabel');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxYear = document.getElementById('lightboxYear');

// Collect data from gallery items
const works = Array.from(galleryItems).map(item => ({
  src: item.querySelector('img')?.src || '',
  label: item.querySelector('.overlay-label')?.textContent || '',
  title: item.querySelector('.overlay-title')?.textContent || '',
  year: item.querySelector('.gallery-info p')?.textContent || '',
  num: item.querySelector('.gallery-placeholder span')?.textContent || '',
  hasImg: !item.querySelector('.gallery-thumb').classList.contains('no-img'),
}));

let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const work = works[currentIndex];
  lightboxLabel.textContent = work.label;
  lightboxTitle.textContent = work.title;
  lightboxYear.textContent = work.year;

  // Try to load image; fall back to placeholder
  const testImg = new Image();
  testImg.onload = () => {
    lightboxImg.src = work.src;
    lightboxImg.style.display = '';
    lightboxPlaceholder.classList.remove('active');
  };
  testImg.onerror = () => {
    lightboxImg.style.display = 'none';
    lightboxNum.textContent = work.num;
    lightboxPlaceholder.classList.add('active');
  };
  testImg.src = work.src;
}

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    openLightbox(parseInt(item.dataset.index, 10));
  });
});

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);

document.getElementById('lightboxPrev').addEventListener('click', () => {
  const visibleItems = Array.from(galleryItems).filter(i => !i.classList.contains('hidden'));
  const currentEl = visibleItems.find(i => parseInt(i.dataset.index, 10) === currentIndex);
  const pos = visibleItems.indexOf(currentEl);
  const prevEl = visibleItems[(pos - 1 + visibleItems.length) % visibleItems.length];
  currentIndex = parseInt(prevEl.dataset.index, 10);
  updateLightbox();
});

document.getElementById('lightboxNext').addEventListener('click', () => {
  const visibleItems = Array.from(galleryItems).filter(i => !i.classList.contains('hidden'));
  const currentEl = visibleItems.find(i => parseInt(i.dataset.index, 10) === currentIndex);
  const pos = visibleItems.indexOf(currentEl);
  const nextEl = visibleItems[(pos + 1) % visibleItems.length];
  currentIndex = parseInt(nextEl.dataset.index, 10);
  updateLightbox();
});

// Close on backdrop click
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

// Keyboard navigation
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
  if (e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
});

/* ===== SCROLL REVEAL ===== */
const reveals = document.querySelectorAll('.gallery-item, .about-grid, .contact-inner');
reveals.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

reveals.forEach(el => observer.observe(el));
