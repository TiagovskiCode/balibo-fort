/* main.js — cabeçalho sobre a fotografia e menu em ecrãs estreitos. Sem dependências, sem recolha de dados. */
(() => {
  'use strict';
  const header = document.querySelector('.head');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  // Sobre a fotografia de entrada o cabeçalho é transparente; passa a muralha sólida quando ela sai
  if (document.body.classList.contains('is-over')) {
    const top = document.querySelector('main > :not(.intro)');
    new IntersectionObserver(([e]) => header.classList.toggle('is-solid', !e.isIntersecting), { rootMargin: '-90px 0px 0px' }).observe(top);
  }
  if (!toggle || !nav) return;

  const desktop = window.matchMedia('(min-width: 75rem)'); // igual ao CSS
  const label = toggle.querySelector('.nav-toggle__label');
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const setOpen = (open, returnFocus = true) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    label.textContent = open ? 'Close' : 'Menu';
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-locked', open);
    document.querySelectorAll('main, .foot, .skip-link, .bar').forEach((el) => el.toggleAttribute('inert', open));
    if (open) nav.querySelector('a')?.focus(); else if (returnFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  nav.addEventListener('click', (e) => { if (isOpen() && e.target.closest('a')) setOpen(false, false); });
  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { e.preventDefault(); setOpen(false); return; }
    if (e.key !== 'Tab') return;
    const items = [...header.querySelectorAll('.brand, .nav-toggle, #site-nav a[href]')];
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  desktop.addEventListener('change', (e) => { if (e.matches && isOpen()) setOpen(false, false); });
})();
