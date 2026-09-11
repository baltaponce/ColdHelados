/* ═══════════════════════════════════════════════════════
   Cold Helados — main.js
   Interactividad: Navbar, Filtros, Carrito, Animaciones
   ═══════════════════════════════════════════════════════ */

'use strict';

// ── NAVBAR SCROLL ─────────────────────────────────────────
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 25);
}, { passive: true });

// ── MOBILE MENU ──────────────────────────────────────────
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close menu on link click
navLinks.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ── ACTIVE NAV LINK (scroll spy) ─────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const observerNav = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkEls.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(sec => observerNav.observe(sec));

// ── SCROLL REVEAL ─────────────────────────────────────────
const revealEls = document.querySelectorAll(
  '.sabor-card, .producto-card, .productos-cta, .info-card, .valor-item, .historia-content, .historia-img-wrap, .section-header, .pedido-form-wrap, .sabores-cta'
);

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  if (i % 3 === 1) el.classList.add('reveal-delay-1');
  if (i % 3 === 2) el.classList.add('reveal-delay-2');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));

// ── FLAVOR FILTER & EXPAND ────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const saborCards = document.querySelectorAll('.sabor-card');
const btnVerMasSabores = document.getElementById('btn-ver-mas-sabores');
const wrapVerMasSabores = document.getElementById('wrap-ver-mas-sabores');
let saboresExpanded = false;

function updateSaboresVisibility() {
  const activeBtn = document.querySelector('.filter-btn.active');
  const filter = activeBtn ? activeBtn.dataset.filter : 'all';

  let matchIndex = 0;
  saborCards.forEach((card) => {
    const matches = filter === 'all' || card.dataset.category === filter;
    if (matches) {
      if (filter === 'all' && !saboresExpanded && matchIndex >= 3) {
        card.classList.add('hidden');
      } else {
        card.classList.remove('hidden');
        card.classList.add('visible');
        card.style.opacity = '1';
        card.style.transform = 'none';
      }
      matchIndex++;
    } else {
      card.classList.add('hidden');
    }
  });

  // Visibilidad del botón 'Ver más' en Sabores
  if (filter === 'all' && saborCards.length > 3) {
    if (wrapVerMasSabores) wrapVerMasSabores.style.display = 'block';
    if (btnVerMasSabores) {
      btnVerMasSabores.setAttribute('aria-expanded', String(saboresExpanded));
      btnVerMasSabores.querySelector('.btn-text').textContent = saboresExpanded ? 'Ver menos' : 'Ver más sabores';
      btnVerMasSabores.querySelector('.btn-icon').textContent = saboresExpanded ? '↑' : '↓';
    }
  } else {
    if (wrapVerMasSabores) wrapVerMasSabores.style.display = 'none';
  }
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    updateSaboresVisibility();
  });
});

if (btnVerMasSabores) {
  btnVerMasSabores.addEventListener('click', () => {
    saboresExpanded = !saboresExpanded;
    updateSaboresVisibility();
    if (!saboresExpanded) {
      document.getElementById('sabores').scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Inicializar estado de Sabores
updateSaboresVisibility();

// ── PRODUCTOS EXPAND ──────────────────────────────────────
const productoCards = document.querySelectorAll('.producto-card');
const btnVerMasProductos = document.getElementById('btn-ver-mas-productos');
const wrapVerMasProductos = document.getElementById('wrap-ver-mas-productos');
let productosExpanded = false;

function updateProductosVisibility() {
  productoCards.forEach((card, i) => {
    if (!productosExpanded && i >= 3) {
      card.classList.add('hidden');
    } else {
      card.classList.remove('hidden');
      card.classList.add('visible');
      card.style.opacity = '1';
      card.style.transform = 'none';
    }
  });

  if (productoCards.length > 3) {
    if (wrapVerMasProductos) wrapVerMasProductos.style.display = 'block';
    if (btnVerMasProductos) {
      btnVerMasProductos.setAttribute('aria-expanded', String(productosExpanded));
      btnVerMasProductos.querySelector('.btn-text').textContent = productosExpanded ? 'Ver menos' : 'Ver más productos';
      btnVerMasProductos.querySelector('.btn-icon').textContent = productosExpanded ? '↑' : '↓';
    }
  } else {
    if (wrapVerMasProductos) wrapVerMasProductos.style.display = 'none';
  }
}

if (btnVerMasProductos) {
  btnVerMasProductos.addEventListener('click', () => {
    productosExpanded = !productosExpanded;
    updateProductosVisibility();
    if (!productosExpanded) {
      document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Inicializar estado de Productos
updateProductosVisibility();

// ── TOAST NOTIFICATION ────────────────────────────────────
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message, duration = 2800) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
}

// ── ADD TO ORDER (CART) ───────────────────────────────────
const cart = {};

document.querySelectorAll('.btn-agregar').forEach(btn => {
  btn.addEventListener('click', () => {
    const card  = btn.closest('.sabor-card');
    const name  = card.querySelector('.sabor-name').textContent;
    const price = card.querySelector('.sabor-price').firstChild.textContent.trim();

    // Update cart count
    cart[name] = (cart[name] || 0) + 1;

    // Button feedback
    const original = btn.textContent;
    btn.textContent = '✓ Agregado';
    btn.classList.add('added');
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove('added');
    }, 1500);

    // Toast
    showToast(`🍦 ${name} agregado al pedido (×${cart[name]})`);
  });
});

// ── CONTACT FORM ──────────────────────────────────────────
const form = document.getElementById('pedido-form');
const formSuccess = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nombre  = document.getElementById('form-nombre').value.trim();
  const mensaje = document.getElementById('form-mensaje').value.trim();

  if (!nombre || !mensaje) {
    showToast('⚠️ Por favor completá tu nombre y mensaje.');
    return;
  }

  // Simulate submission
  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.textContent = 'Enviando...';
  submitBtn.disabled = true;

  setTimeout(() => {
    formSuccess.classList.add('visible');
    form.reset();
    submitBtn.textContent = 'Enviar Mensaje 🍦';
    submitBtn.disabled = false;

    setTimeout(() => formSuccess.classList.remove('visible'), 5000);
  }, 1200);
});

// ── HERO PARALLAX ─────────────────────────────────────────
const heroImg = document.querySelector('.hero-img');
if (heroImg) {
  let parallaxTicking = false;
  window.addEventListener('scroll', () => {
    if (!parallaxTicking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
          heroImg.style.transform = `scale(1.05) translateY(${scrollY * 0.15}px)`;
        }
        parallaxTicking = false;
      });
      parallaxTicking = true;
    }
  }, { passive: true });
}

// ── SMOOTH COUNTER ANIMATION ──────────────────────────────
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1500;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    if (typeof target === 'number') {
      el.textContent = Math.floor(eased * target) + suffix;
    }
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Trigger counters when stats are visible
const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
  const statObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      const statNums = document.querySelectorAll('.stat-num');
      // Only animate the first stat ("+20")
      const firstStat = statNums[0];
      if (firstStat && firstStat.textContent.includes('+20')) {
        animateCounter(firstStat, 20, '+');
      }
      statObserver.disconnect();
    }
  }, { threshold: 0.5 });
  statObserver.observe(statsSection);
}


console.log('%c🍦 Cold Helados', 'color:#00d4ff;font-size:1.5rem;font-weight:bold;');
console.log('%cEl sabor más frío de la ciudad — Capitán Sarmiento', 'color:#94a3b8;');
