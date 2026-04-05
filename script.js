/* ═══════════════════════════════════════════
   PATHIRAI KADAI — script.js
   ═══════════════════════════════════════════ */

'use strict';

// ── DOM refs ────────────────────────────────
const navbar       = document.getElementById('navbar');
const hamburger    = document.getElementById('hamburger');
const navList      = document.getElementById('navList');
const navLinks     = document.querySelectorAll('.nl');
const catTabs      = document.querySelectorAll('.cat-tab');
const prodCards    = document.querySelectorAll('.prod-card');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');
const modalEmoji   = document.getElementById('modalEmoji');
const modalTitle   = document.getElementById('modalTitle');
const modalDesc    = document.getElementById('modalDesc');
const modalWaLink  = document.getElementById('modalWaLink');
const floatWa      = document.getElementById('floatWa');
const sections     = document.querySelectorAll('section[id]');

/* ══════════════════════════════════════════
   1. STICKY NAVBAR – scroll shadow + hide
══════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
  handleFloatWa();
}, { passive: true });

/* ══════════════════════════════════════════
   2. HAMBURGER – mobile menu toggle
══════════════════════════════════════════ */
hamburger.addEventListener('click', () => {
  const isOpen = navList.classList.toggle('open');
  hamburger.innerHTML = isOpen
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navList.classList.remove('open');
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Close menu on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target) && navList.classList.contains('open')) {
    navList.classList.remove('open');
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  }
});

/* ══════════════════════════════════════════
   3. ACTIVE NAV LINK – on scroll
══════════════════════════════════════════ */
function updateActiveNav() {
  let currentId = '';
  const offset = 120;

  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top <= offset) currentId = sec.getAttribute('id');
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentId) {
      link.classList.add('active');
    }
  });
}

/* ══════════════════════════════════════════
   4. SCROLL REVEAL – IntersectionObserver
══════════════════════════════════════════ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings in same parent
        const siblings = Array.from(entry.target.parentElement.children)
          .filter(el => el.classList.contains('reveal') || el.classList.contains('reveal-right'));
        const index = siblings.indexOf(entry.target);
        const delay = index * 80;

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

document.querySelectorAll('.reveal, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ══════════════════════════════════════════
   5. PRODUCT CATEGORY FILTER TABS
══════════════════════════════════════════ */
catTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Update active tab
    catTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const cat = tab.dataset.cat;

    prodCards.forEach(card => {
      if (cat === 'all' || card.dataset.cat === cat) {
        card.classList.remove('hidden');
        // Re-trigger reveal animation
        card.classList.remove('visible');
        void card.offsetWidth; // force reflow
        card.classList.add('visible');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ══════════════════════════════════════════
   6. PRODUCT MODAL
══════════════════════════════════════════ */
function openModal(emoji, title, desc) {
  modalEmoji.textContent = emoji;
  modalTitle.textContent = title;
  modalDesc.textContent  = desc;

  const encoded = encodeURIComponent('Hi, I am interested in buying ' + title + '. Please share details.');
  modalWaLink.href = 'https://wa.me/919876543210?text=' + encoded;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Open on card click
prodCards.forEach(card => {
  card.addEventListener('click', () => {
    openModal(
      card.dataset.img,
      card.dataset.title,
      card.dataset.desc
    );
  });
  // Keyboard support
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.click();
    }
  });
});

// Close via button
modalClose.addEventListener('click', closeModal);

// Close via overlay click (outside box)
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});

// Close via Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
    closeModal();
  }
});

/* ══════════════════════════════════════════
   7. FLOATING WHATSAPP – show/hide on scroll
══════════════════════════════════════════ */
function handleFloatWa() {
  if (window.scrollY > 300) {
    floatWa.style.opacity = '1';
    floatWa.style.transform = 'scale(1)';
  } else {
    floatWa.style.opacity = '0';
    floatWa.style.transform = 'scale(0.7)';
  }
}
// Initial state
floatWa.style.transition = 'opacity .4s ease, transform .4s ease';
floatWa.style.opacity = '0';
floatWa.style.transform = 'scale(0.7)';

/* ══════════════════════════════════════════
   8. SMOOTH SCROLL for anchor links
══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ══════════════════════════════════════════
   9. HERO EMOJI CARD – random float animation
══════════════════════════════════════════ */
document.querySelectorAll('.em-card').forEach((card, i) => {
  const amplitude = 6 + (i % 3) * 3;
  const duration  = 2.5 + (i % 4) * 0.5;
  const delay     = i * 0.2;
  card.style.animation =
    `floatIn .6s ease ${card.style.getPropertyValue('--d')} both, float${i % 2 === 0 ? 'Up' : 'Down'} ${duration}s ease-in-out ${delay}s infinite`;
});

// Inject float keyframes dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes floatUp   { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-8px)} }
  @keyframes floatDown { 0%,100%{transform:translateY(0)}  50%{transform:translateY(8px)}  }
`;
document.head.appendChild(style);

/* ══════════════════════════════════════════
   10. COUNTER ANIMATION – hero stats
══════════════════════════════════════════ */
function animateCounter(el, target, suffix = '') {
  const duration = 1800;
  const start = performance.now();
  const isFloat = target % 1 !== 0;

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value = eased * target;
    el.textContent = (isFloat ? value.toFixed(0) : Math.floor(value)) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// Observe hero stats section
const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.hstat strong').forEach(el => {
        const text = el.textContent;
        const num  = parseFloat(text.replace(/[^0-9.]/g, ''));
        const suf  = text.replace(/[0-9.]/g, '');
        animateCounter(el, num, suf);
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ══════════════════════════════════════════
   INIT — run on DOM ready
══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  updateActiveNav();
  handleFloatWa();
  console.log('🍳 Pathirai Kadai website loaded! Made with ❤️ for Madurai.');
});
