/* ============================================================
   NAVOR — Shared script
   ============================================================ */

// Header scroll state
const header = document.getElementById('header');
if (header) {
  const onScroll = () => {
    if (window.scrollY > 12) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');
if (reveals.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));
}

// Counter animation
const counters = document.querySelectorAll('[data-counter]');
if (counters.length) {
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.counter);
    const decimals = (target.toString().split('.')[1] || '').length;
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = target * eased;
      el.textContent = value.toLocaleString('pt-BR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterIO.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach((el) => counterIO.observe(el));
}

// Smooth scroll for in-page anchors only
document.querySelectorAll('a[href^="#"]').forEach(link => {
  const href = link.getAttribute('href');
  if (href === '#' || href.length < 2) return;
  link.addEventListener('click', (e) => {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 76;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// Tabs
document.querySelectorAll('[data-tabs]').forEach(group => {
  const buttons = group.querySelectorAll('.tab-nav button');
  const contents = group.querySelectorAll('.tab-content');
  buttons.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      if (contents[i]) contents[i].classList.add('active');
    });
  });
});

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const mainNav = document.querySelector('header nav');
if (mobileToggle && mainNav) {
  const setIcon = (open) => {
    mobileToggle.innerHTML = open
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    mobileToggle.setAttribute('aria-expanded', String(open));
  };

  mobileToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('mobile-open');
    setIcon(isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Fecha ao clicar em qualquer link do menu
  mainNav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && mainNav.classList.contains('mobile-open')) {
      mainNav.classList.remove('mobile-open');
      setIcon(false);
      document.body.style.overflow = '';
    }
  });

  // Fecha se redimensiona para desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1100 && mainNav.classList.contains('mobile-open')) {
      mainNav.classList.remove('mobile-open');
      setIcon(false);
      document.body.style.overflow = '';
    }
  });
}
