/* lightbox.js — galeria acessível sobre <dialog> modal.
   Teclado: ← → navegam, Home/End, Esc fecha, Tab preso no diálogo, foco devolvido ao item de origem.
   Rato/toque: botões e swipe horizontal. */
(() => {
  'use strict';
  const triggers = [...document.querySelectorAll('[data-lightbox]')];
  const dlg = document.getElementById('lightbox');
  if (!triggers.length || !dlg || typeof dlg.showModal !== 'function') return;

  const img = dlg.querySelector('.lightbox__img');
  const cap = dlg.querySelector('.lightbox__cap');
  const count = dlg.querySelector('.lightbox__count');
  const btnClose = dlg.querySelector('.lightbox__close');
  const btnPrev = dlg.querySelector('.lightbox__prev');
  const btnNext = dlg.querySelector('.lightbox__next');
  let index = 0, origin = null;

  const show = (i) => {
    index = (i + triggers.length) % triggers.length;
    const t = triggers[index];
    img.src = t.dataset.full || t.querySelector('img').src;
    img.alt = t.dataset.alt || t.querySelector('img').alt;
    cap.textContent = t.dataset.caption || '';
    count.textContent = `${index + 1} / ${triggers.length}`;
  };
  const open = (i, from) => { origin = from; show(i); dlg.showModal(); document.body.style.overflow = 'hidden'; btnClose.focus(); };
  const close = () => dlg.close();

  triggers.forEach((t, i) => t.addEventListener('click', () => open(i, t)));
  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', () => show(index - 1));
  btnNext.addEventListener('click', () => show(index + 1));
  // Clique no fundo (fora da figura) fecha
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.classList.contains('lightbox__stage')) close(); });
  dlg.addEventListener('close', () => { document.body.style.overflow = ''; origin && origin.focus(); });

  dlg.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'ArrowLeft': e.preventDefault(); show(index - 1); break;
      case 'ArrowRight': e.preventDefault(); show(index + 1); break;
      case 'Home': e.preventDefault(); show(0); break;
      case 'End': e.preventDefault(); show(triggers.length - 1); break;
      case 'Tab': {                      // foco preso
        const f = [btnClose, btnPrev, btnNext];
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        break;
      }
      // Esc: o <dialog> fecha nativamente
    }
  });

  // Swipe
  let x0 = null;
  dlg.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
  });
})();
