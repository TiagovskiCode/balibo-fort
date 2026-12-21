/* intro.js — abertura (cerca de 3 s): o portão do forte, a bandeira de Timor-Leste sobe no mastro, as nuvens passam e a
   câmara entra pelo portão até à fotografia de entrada, que já está carregada por baixo.
   Só corre se o <head> tiver posto "intro-on". Qualquer tecla, toque, clique ou scroll termina-a. Se a imagem do portão não
   estiver pronta a tempo, a página aparece sem abertura: nunca é um ecrã de espera. */
(() => {
  'use strict';
  const root = document.documentElement, box = document.querySelector('.intro');
  if (!box || !root.classList.contains('intro-on')) return;
  const hero = document.querySelector('.hero'), photo = hero.querySelector('.hero__ph'), copy = hero.querySelector('.hero__copy'), head = document.querySelector('.head');
  const wide = innerWidth > innerHeight;
  // Medidas em % da fotografia do portão (as mesmas de scripts/intro-plates.mjs)
  const G = wide ? { file: box.dataset.wide, ratio: 1210 / 800, pole: 50.05, top: 11.6, foot: 53.4, flag: 12.5, gate: [50.6, 81.2], hole: [15.8, 22.9], zoom: 1.14 }
    : { file: box.dataset.tall, ratio: 1100 / 1650, pole: 37.2, top: 5.6, foot: 39, flag: 27, gate: [38.4, 67.4], hole: [32.8, 21.5], zoom: 1.12 };

  const W = Math.max(innerWidth, innerHeight * G.ratio), H = W / G.ratio;
  const left = Math.min(0, Math.max(innerWidth - W, innerWidth / 2 - (W * G.gate[0]) / 100));
  const topAt = Math.min(0, Math.max(innerHeight - H, innerHeight * (wide ? 0.84 : 0.68) - (H * G.gate[1]) / 100));
  const scene = box.querySelector('.intro__scene'), flag = box.querySelector('.intro__flag'), plate = new Image();
  plate.className = 'intro__plate'; plate.alt = ''; scene.append(plate);
  scene.style.cssText = `width:${W}px;height:${H}px;left:${left}px;top:${topAt}px;transform-origin:${G.gate[0]}% ${G.gate[1]}%`;
  box.querySelector('.intro__sky').style.bottom = `${100 - (G.gate[1] - G.hole[1] / 2) + 1}%`; // o céu acaba na verga: no vão vê-se a página
  for (const c of box.querySelectorAll('.intro__cloud')) c.style.backgroundImage = `url("${box.dataset.sky}")`;

  let done = false, raf = 0; const running = [];
  const finish = () => {
    if (done) return; done = true;
    cancelAnimationFrame(raf); running.forEach((a) => a.cancel());
    root.classList.remove('intro-on'); box.remove();
    for (const t of STOP) removeEventListener(t, finish, true);
  };
  const STOP = ['keydown', 'pointerdown', 'wheel', 'touchmove'];
  for (const t of STOP) addEventListener(t, finish, { capture: true, passive: true });

  // Bandeira oficial (proporção 1:2; geometria e cores do ficheiro normalizado), desenhada uma vez e ondulada em colunas
  const flagArt = () => {
    const c = document.createElement('canvas'); c.width = 720; c.height = 360; const x = c.getContext('2d'); x.scale(20, 20);
    const tri = (color, tip) => { x.fillStyle = color; x.beginPath(); x.moveTo(0, 0); x.lineTo(tip, 9); x.lineTo(0, 18); x.fill(); };
    x.fillStyle = '#da291c'; x.fillRect(0, 0, 36, 18); tri('#ffc72c', 18); tri('#000', 12);
    x.fillStyle = '#fff'; x.fill(new Path2D('m2.7816 6.2586 3.8155 4.2431-5.5809-1.1901 5.2145-2.3175-2.8564 4.9399z'));
    return c;
  };
  const wave = (art) => {
    const w = (W * G.flag) / 100, h = w / 2, dpr = Math.min(devicePixelRatio || 1, 2), pad = h * 0.3;
    const c = flag; c.width = w * dpr; c.height = (h + pad * 2) * dpr; c.style.cssText = `width:${w}px;height:${h + pad * 2}px;left:${G.pole}%;top:${G.top}%;margin-top:${-pad}px`;
    const x = c.getContext('2d'), cw = 2, n = Math.floor(c.width / cw); const t0 = performance.now();
    const draw = (now) => {
      const t = (now - t0) / 1000; x.clearRect(0, 0, c.width, c.height);
      for (let i = 0; i < n; i++) {
        const u = i / n, amp = h * dpr * 0.075 * Math.pow(u, 0.75), a = u * 7.4 - t * 7.6, b = u * 13 - t * 11;
        const y = pad * dpr + Math.sin(a) * amp + Math.sin(b) * amp * 0.28 + u * u * h * dpr * 0.07, px = i * cw;
        x.drawImage(art, u * 720, 0, 720 / n, 360, px, y, cw, h * dpr);
        const s = Math.cos(a) * 0.2 * Math.min(1, u * 3); x.fillStyle = s > 0 ? `rgba(8,10,14,${0.1 + s})` : `rgba(255,236,214,${-s * 0.55})`; x.fillRect(px, Math.round(y), cw, Math.round(h * dpr) - 1);
      }
      if (!done) raf = requestAnimationFrame(draw);
    };
    draw(t0);
    return h;
  };

  // Desenha a cena uma vez, ainda tapada pelo fundo, e só depois arranca: o primeiro desenho é o único pesado
  let h;
  const warm = () => { if (done) return; h = wave(flagArt()); box.classList.add('is-ready'); requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(play))); };

  const play = () => {
    if (done) return;
    const T = 3000, inOut = 'cubic-bezier(.45,0,.15,1)', go = (el, frames, o) => { const a = el.animate(frames, { fill: 'both', ...o }); running.push(a); return a; };
    box.classList.add('is-playing');
    const rise = (H * (G.foot - G.top)) / 100 - h * 0.35;
    // Quanto é preciso aproximar para o vão passar os quatro cantos do ecrã
    const ox = left + (W * G.gate[0]) / 100, oy = topAt + (H * G.gate[1]) / 100, hw = (W * G.hole[0]) / 200, hh = (H * G.hole[1]) / 200;
    const z = Math.max(ox / hw, (innerWidth - ox) / hw, oy / hh, (innerHeight - oy) / hh) * 1.12;
    go(box.querySelector('.intro__shade'), [{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' });
    go(flag, [{ transform: `translateY(${rise}px)` }, { transform: 'none' }], { delay: 180, duration: 1500, easing: inOut });
    go(box.querySelector('.intro__cloud'), [{ transform: 'translateX(0) scale(1.12)' }, { transform: 'translateX(-5%) scale(1.16)' }], { duration: T, easing: 'linear' });
    go(box.querySelector('.intro__cloud--near'), [{ transform: 'translateX(4%) scale(-1.35, 1.2)' }, { transform: 'translateX(-9%) scale(-1.4, 1.24)' }], { duration: T, easing: 'linear' });
    // Parte lenta até 60 % do tempo; depois a travessia. A fotografia de entrada acompanha o vão: em cada instante tem o
    // tamanho mínimo que o preenche, até coincidir com o ecrã. Amostrado em 40 passos para as duas camadas irem a par.
    const vw = innerWidth, vh = innerHeight, near = 1.045, cut = 0.58, N = 40, S = [], P = [];
    const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
    const full = Math.max(ox / hw, (vw - ox) / hw, oy / hh, (vh - oy) / hh);
    for (let i = 0; i <= N; i++) {
      const t = i / N, k = t <= cut ? 1 + (near - 1) * (t / cut) : near * Math.pow(z / near, ease((t - cut) / (1 - cut)));
      const q = Math.min(1, Math.max(0, (k - near) / (full - near))), cx = ox + (vw / 2 - ox) * q, cy = oy + (vh / 2 - oy) * q;
      const L = Math.max(0, ox - hw * k), R = Math.min(vw, ox + hw * k), U = Math.max(0, oy - hh * k), D = Math.min(vh, oy + hh * k);
      const cover = q === 1 ? 1 : 1.02 * Math.max((cx - L) / (vw / 2), (R - cx) / (vw / 2), (cy - U) / (vh / 2), (D - cy) / (vh / 2));
      S.push({ transform: `scale(${k})`, offset: t });
      P.push({ transform: `translate(${cx - vw / 2}px, ${cy - vh / 2}px) scale(${cover})`, offset: t });
    }
    go(scene, S, { duration: T }); go(photo, P, { duration: T });
    go(copy, [{ opacity: 0, transform: 'translateY(1.5rem)' }, { opacity: 1, transform: 'none' }], { delay: T - 420, duration: 700, easing: 'cubic-bezier(.23,1,.32,1)' });
    go(head, [{ opacity: 0 }, { opacity: 1 }], { delay: T - 420, duration: 500, easing: 'ease-out' });
    // No fim retira a cena; o texto acaba de entrar já sobre a página livre
    scene.getAnimations()[0].finished.then(() => { if (done) return; box.style.visibility = 'hidden'; setTimeout(finish, 320); }).catch(() => {});
  };

  plate.src = G.file;
  const limit = new Promise((_, no) => setTimeout(no, 1000));
  Promise.race([Promise.all([plate.decode(), photo.querySelector('img').decode()]), limit]).then(warm, finish);
})();
