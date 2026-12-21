/* compare.js — antes e depois da Fort House. Sem JavaScript ficam as duas fotografias, uma sob a outra. */
(() => {
  'use strict';
  document.querySelectorAll('[data-compare]').forEach((box) => {
    const range = box.querySelector('input[type="range"]');
    const pair = box.querySelector('.compare__pair');
    const set = (v) => {
      const n = Math.min(100, Math.max(0, v));
      range.value = n;
      box.style.setProperty('--at', n + '%');
      range.setAttribute('aria-valuetext', `${Math.round(n)}% July 2013, ${Math.round(100 - n)}% restored`);
    };
    box.classList.add('is-live');
    range.addEventListener('input', () => set(+range.value));
    const fromPointer = (e) => { const r = pair.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
    pair.addEventListener('pointerdown', (e) => { pair.setPointerCapture(e.pointerId); fromPointer(e); });
    pair.addEventListener('pointermove', (e) => { if (pair.hasPointerCapture(e.pointerId)) fromPointer(e); });
    pair.addEventListener('dragstart', (e) => e.preventDefault());
    set(50);
  });
})();
