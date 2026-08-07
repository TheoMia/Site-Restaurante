/* =========================================================
   Braza & Cia — interações da landing page
   ========================================================= */
(function () {
  'use strict';

  /* ---------- CONFIGURAÇÃO ---------- */
  // Troque pelo número real da loja (formato internacional, só dígitos).
  const WHATSAPP = '5511999999999';

  /* ---------- Links de WhatsApp ---------- */
  // Cada elemento [data-whatsapp] monta sua própria mensagem via data-msg.
  document.querySelectorAll('[data-whatsapp]').forEach(function (el) {
    const msg = el.dataset.msg || 'Olá! Vim pelo site da Braza & Cia.';
    el.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  });

  /* ---------- Menu mobile ---------- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  function closeNav() {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Abrir menu');
    document.body.classList.remove('nav-open');
  }

  burger.addEventListener('click', function () {
    const open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('nav-open', open);
  });

  // Fecha ao clicar num link, ao apertar Esc ou ao voltar pro desktop.
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeNav();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      closeNav();
      burger.focus();
    }
  });

  const desktop = window.matchMedia('(min-width: 821px)');
  desktop.addEventListener('change', function (e) {
    if (e.matches) closeNav();
  });

  /* ---------- Header com fundo sólido ao rolar ---------- */
  const header = document.getElementById('header');
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      header.classList.toggle('is-stuck', window.scrollY > 20);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Rolagem suave com compensação do header fixo ---------- */
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = header.offsetHeight + 12;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
    });
  });

  /* ---------- Revelar seções ao entrar na tela ---------- */
  const revealables = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        // Pequeno escalonamento quando vários elementos entram juntos.
        entry.target.style.transitionDelay = Math.min(i * 80, 240) + 'ms';
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealables.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Link ativo no menu conforme a seção visível ---------- */
  const navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__list a'));
  const sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- FAQ (accordion acessível) ---------- */
  document.querySelectorAll('.acc__trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const panel = document.getElementById(trigger.getAttribute('aria-controls'));
      const item = trigger.closest('.acc__item');
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      // Comportamento sanfona: fecha os demais.
      document.querySelectorAll('.acc__trigger').forEach(function (other) {
        if (other === trigger) return;
        other.setAttribute('aria-expanded', 'false');
        other.closest('.acc__item').classList.remove('is-open');
        document.getElementById(other.getAttribute('aria-controls')).hidden = true;
      });

      trigger.setAttribute('aria-expanded', String(!isOpen));
      item.classList.toggle('is-open', !isOpen);
      panel.hidden = isOpen;
    });
  });

  /* ---------- Ano no rodapé ---------- */
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
