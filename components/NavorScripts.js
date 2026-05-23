'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const ICON_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
const ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

export default function NavorScripts() {
  const pathname = usePathname();

  useEffect(() => {
    const cleanups = [];

    // ---- Header scroll state ----
    const header = document.getElementById('header');
    if (header) {
      const onScroll = () => {
        if (window.scrollY > 12) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      cleanups.push(() => window.removeEventListener('scroll', onScroll));
    }

    // ---- Reveal on scroll ----
    // Tell CSS that JS is ready to drive reveals (CSS gates opacity:0 on this class).
    document.documentElement.classList.add('js-reveal');

    const reveals = document.querySelectorAll('.reveal:not(.visible)');
    let revealIO;
    if (reveals.length) {
      revealIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealIO.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -10% 0px' }
      );
      reveals.forEach((el) => revealIO.observe(el));
      cleanups.push(() => revealIO.disconnect());
    }

    // Safety net: if anything still has .reveal without .visible after 2s
    // (e.g., observer never fired because element is huge or below the fold of a short page),
    // just force it visible. The user should never see permanently hidden content.
    const safetyTimer = window.setTimeout(() => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.2) el.classList.add('visible');
      });
    }, 2000);
    cleanups.push(() => window.clearTimeout(safetyTimer));

    // ---- Counter animation ----
    const counters = document.querySelectorAll('[data-counter]:not([data-counter-done])');
    let counterIO;
    if (counters.length) {
      const animateCounter = (el) => {
        if (el.dataset.counterDone) return; // StrictMode / re-mount guard
        el.dataset.counterDone = '1';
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
            maximumFractionDigits: decimals,
          });
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      counterIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              counterIO.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach((el) => counterIO.observe(el));
      cleanups.push(() => counterIO.disconnect());
    }

    // ---- Smooth scroll for in-page anchors ----
    const anchorClickHandlers = [];
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      const href = link.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const handler = (e) => {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offset = 76;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      };
      link.addEventListener('click', handler);
      anchorClickHandlers.push([link, handler]);
    });
    cleanups.push(() => {
      anchorClickHandlers.forEach(([el, h]) => el.removeEventListener('click', h));
    });

    // ---- Tabs ----
    const tabHandlers = [];
    document.querySelectorAll('[data-tabs]').forEach((group) => {
      const buttons = group.querySelectorAll('.tab-nav button');
      const contents = group.querySelectorAll('.tab-content');
      buttons.forEach((btn, i) => {
        const handler = () => {
          buttons.forEach((b) => b.classList.remove('active'));
          contents.forEach((c) => c.classList.remove('active'));
          btn.classList.add('active');
          if (contents[i]) contents[i].classList.add('active');
        };
        btn.addEventListener('click', handler);
        tabHandlers.push([btn, handler]);
      });
    });
    cleanups.push(() => {
      tabHandlers.forEach(([el, h]) => el.removeEventListener('click', h));
    });

    // ---- FAQ accordion ----
    const faqHandlers = [];
    document.querySelectorAll('.faq-question').forEach((q) => {
      const handler = () => {
        const item = q.closest('.faq-item');
        if (!item) return;
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      };
      q.addEventListener('click', handler);
      faqHandlers.push([q, handler]);
    });
    cleanups.push(() => {
      faqHandlers.forEach(([el, h]) => el.removeEventListener('click', h));
    });

    // ---- Submenu toggle SÓ NO MOBILE (Serviços) ----
    // No desktop, clicar em "Serviços" navega normalmente pra /servicos
    // e o dropdown abre no hover via CSS — comportamento original preservado.
    // No mobile (menu hamburger aberto), o tap apenas expande o submenu inline.
    const submenuHandlers = [];
    document.querySelectorAll('header nav .has-dropdown > a').forEach((link) => {
      const handler = (e) => {
        if (window.innerWidth > 1100) return;
        const nav = document.querySelector('header nav');
        if (!nav || !nav.classList.contains('mobile-open')) return;
        e.preventDefault();
        e.stopPropagation();
        const li = link.closest('.has-dropdown');
        if (li) li.classList.toggle('submenu-open');
      };
      link.addEventListener('click', handler);
      submenuHandlers.push([link, handler]);
    });
    cleanups.push(() => {
      submenuHandlers.forEach(([el, h]) => el.removeEventListener('click', h));
    });

    // ---- Mobile menu toggle ----
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mainNav = document.querySelector('header nav');
    if (mobileToggle && mainNav) {
      const setIcon = (open) => {
        mobileToggle.innerHTML = open ? ICON_CLOSE : ICON_MENU;
        mobileToggle.setAttribute('aria-expanded', String(open));
      };

      const onToggle = () => {
        const isOpen = mainNav.classList.toggle('mobile-open');
        setIcon(isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
      };
      mobileToggle.addEventListener('click', onToggle);

      const onNavClick = (e) => {
        if (e.target.tagName === 'A' && mainNav.classList.contains('mobile-open')) {
          mainNav.classList.remove('mobile-open');
          setIcon(false);
          document.body.style.overflow = '';
        }
      };
      mainNav.addEventListener('click', onNavClick);

      const onResize = () => {
        if (window.innerWidth > 1100 && mainNav.classList.contains('mobile-open')) {
          mainNav.classList.remove('mobile-open');
          setIcon(false);
          document.body.style.overflow = '';
        }
      };
      window.addEventListener('resize', onResize);

      cleanups.push(() => {
        mobileToggle.removeEventListener('click', onToggle);
        mainNav.removeEventListener('click', onNavClick);
        window.removeEventListener('resize', onResize);
        // Belt-and-suspenders: ensure scroll isn't left locked across navigations.
        document.body.style.overflow = '';
        mainNav.classList.remove('mobile-open');
      });
    }

    // Carrosséis: nada de JS aqui. CSS faz o trabalho com overflow-x: auto
    // (horizontal scrollable) + overflow-y: hidden (vertical bubbles to page).

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
