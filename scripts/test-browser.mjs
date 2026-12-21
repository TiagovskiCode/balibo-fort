// test-browser.mjs — comportamento real em Edge/Chrome. Partes independentes: layout | ui | intro | journeys | a11y (sem argumento: todas).
import { launch } from './browser.mjs';
import { startServer } from './serve.mjs';
import { pages, site } from '../src/site.config.mjs';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const part = process.argv[2];
let fails = 0, n = 0;
const ok = (c, m) => { n++; if (!c) fails++; console.log(`  ${c ? '✓' : '✗'} ${m}`); };
const port = { layout: 4175, ui: 4176, journeys: 4177, a11y: 4178, intro: 4179 }[part] ?? 4175;
const BASE = `http://127.0.0.1:${port}`;
const server = await startServer(port);
const b = await launch();
// A abertura só é testada na parte "intro"; nas outras a sessão já começou
if (part !== 'intro') for (const f of ['newPage', 'newContext']) { const o = b[f].bind(b); b[f] = async (x) => { const c = await o(x); await c.addInitScript(() => { try { sessionStorage.balibo = 1; } catch { /* sem armazenamento */ } }); return c; }; }
const run = (name) => !part || part === name;

// Larguras do briefing, mais telemóvel deitado e tablet deitado
const VIEWS = [[320, 640], [360, 740], [375, 812], [390, 844], [430, 932], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080], [844, 390]];

if (run('layout')) {
  console.log('\nLarguras: erros, recursos, overflow, texto cortado e alvos de toque');
  const queue = VIEWS.flatMap(([w, h]) => pages.map((p) => [w, h, p]));
  const results = [];
  await Promise.all(Array.from({ length: 4 }, async () => {
    const ctx = await b.newContext();
    for (let j; (j = queue.shift());) {
      const [w, h, p] = j; const page = await ctx.newPage(); await page.setViewportSize({ width: w, height: h }); const errs = [];
      page.on('pageerror', (e) => errs.push(e.message));
      page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errs.push(m.text()));
      page.on('requestfailed', (r) => !/ERR_ABORTED/.test(r.failure()?.errorText ?? '') && errs.push('falhou: ' + r.url()));
      page.on('response', (r) => r.status() >= 400 && errs.push(`${r.status()} ${r.url()}`));
      await page.goto(BASE + p.path);
      const r = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth; const vis = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !e.closest('.visually-hidden, dialog');
        const out = [...document.querySelectorAll('h1,h2,h3,p,a,button,dt,dd,li')].filter(vis).filter((e) => { const q = e.getBoundingClientRect(); return !e.classList.contains('skip-link') && q.width && (q.left < -1 || q.right > vw + 1); }).map((e) => e.textContent.trim().slice(0, 30));
        const small = [...document.querySelectorAll('.btn, .bar a, .nav-toggle, .nav__list a, .link, .foot__nav a, .foot address a, .foot__legal a')].filter(vis).filter((e) => { const q = e.getBoundingClientRect(); return q.height < 24 || q.width < 24; }).map((e) => e.textContent.trim().slice(0, 20));
        return { over: document.documentElement.scrollWidth - innerWidth, out, small };
      });
      results.push([w, `${w}×${h} ${p.path}`, errs.length === 0 && r.over <= 0 && !r.out.length && !r.small.length, [errs[0], r.over > 0 && `overflow ${r.over}`, r.out[0] && 'fora: ' + r.out[0], r.small[0] && 'alvo pequeno: ' + r.small[0]].filter(Boolean).join('; ')]);
      await page.close();
    }
    await ctx.close();
  }));
  for (const [, m, c, why] of results.sort((x, y) => x[0] - y[0])) ok(c, m + (why ? ' ← ' + why : ''));
}

if (run('ui')) {
  console.log('\nPágina 404'); {
    const r = await fetch(BASE + '/nao-existe/abc'); const t = await r.text();
    ok(r.status === 404 && t.includes('There is only wall here'), `estado ${r.status} com conteúdo próprio`);
  }
  console.log('\nMenu em ecrã estreito'); {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true }); const page = await ctx.newPage(); await page.goto(BASE + '/');
    const t = page.locator('.nav-toggle'); const active = (f) => page.evaluate(f);
    ok(await t.getAttribute('aria-expanded') === 'false' && !(await page.locator('#site-nav a').first().isVisible()), 'começa fechado e fora da árvore de foco');
    await t.click(); await page.waitForTimeout(450);
    ok(await t.getAttribute('aria-expanded') === 'true' && await t.getAttribute('aria-label') === 'Close menu', 'abre e muda de nome');
    ok(await active(() => !!document.activeElement.closest('#site-nav')), 'foco entra no painel');
    ok(await active(() => document.querySelector('main').inert && document.querySelector('.foot').inert && document.querySelector('.bar').inert), 'página atrás fica inert');
    let trapped = true; for (let i = 0; i < 24; i++) { await page.keyboard.press('Tab'); trapped &&= await active(() => !!document.activeElement.closest('.head')); }
    ok(trapped, 'foco preso (24× Tab)');
    await page.keyboard.press('Escape'); await page.waitForTimeout(350);
    ok(await t.getAttribute('aria-expanded') === 'false' && await active(() => document.activeElement.classList.contains('nav-toggle')), 'Esc fecha e devolve o foco');
    ok(await active(() => !document.querySelector('main').inert && !document.body.classList.contains('nav-locked')), 'página volta a responder');
    await t.click(); await page.waitForTimeout(450); await page.setViewportSize({ width: 1440, height: 900 }); await page.waitForTimeout(200);
    ok(await active(() => !document.querySelector('main').inert), 'passar a ecrã largo com o menu aberto liberta a página');
    await ctx.close();
  }
  console.log('\nMenu em ecrã largo'); {
    const page = await b.newPage({ viewport: { width: 1440, height: 900 } }); await page.goto(BASE + '/dining/');
    ok(!(await page.locator('.nav-toggle').isVisible()), 'sem botão de menu');
    ok((await page.locator('.nav__list [aria-current="page"]').textContent()) === 'Restaurant', 'página atual assinalada');
    await page.close();
  }
  console.log('\nVisualizador da galeria'); {
    const page = await b.newPage({ viewport: { width: 1440, height: 900 } }); await page.goto(BASE + '/gallery/');
    const N = await page.locator('[data-lightbox]').count(); const count = () => page.locator('.lightbox__count').innerText();
    await page.locator('[data-lightbox]').first().focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(150);
    ok(await page.evaluate(() => document.getElementById('lightbox').open && document.activeElement.classList.contains('lightbox__close')), 'abre com Enter, foco em fechar');
    ok(await count() === `1 / ${N}`, `contador 1 / ${N}`);
    await page.keyboard.press('ArrowRight'); ok(await count() === `2 / ${N}`, 'seta direita');
    await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft'); ok(await count() === `${N} / ${N}`, 'seta esquerda dá a volta');
    await page.keyboard.press('Home'); ok(await count() === `1 / ${N}`, 'Home'); await page.keyboard.press('End'); ok(await count() === `${N} / ${N}`, 'End');
    let trapped = true; for (let i = 0; i < 8; i++) { await page.keyboard.press('Tab'); trapped &&= await page.evaluate(() => !!document.activeElement.closest('#lightbox')); }
    ok(trapped, 'foco preso no diálogo');
    let loaded = true; await page.keyboard.press('Home');
    for (let i = 0; i < N; i++) { loaded &&= await page.evaluate(async () => { const i = document.querySelector('.lightbox__img'); await i.decode().catch(() => {}); return i.naturalWidth > 400 && i.alt.length > 15; }); await page.keyboard.press('ArrowRight'); }
    ok(loaded, `as ${N} fotografias abrem, com texto alternativo`);
    await page.keyboard.press('Escape'); await page.waitForTimeout(150);
    ok(await page.evaluate(() => !document.getElementById('lightbox').open && document.activeElement.hasAttribute('data-lightbox')), 'Esc fecha e devolve o foco');
    await page.close();
  }
  console.log('\nAntes e depois'); {
    const page = await b.newPage({ viewport: { width: 1440, height: 900 } }); await page.goto(BASE + '/history/');
    const r = page.locator('[data-compare] input'); const at = () => page.evaluate(() => document.querySelector('[data-compare]').style.getPropertyValue('--at'));
    await r.focus(); await page.keyboard.press('ArrowRight'); ok(await at() === '51%', 'teclado move a divisão'); await page.keyboard.press('Home'); ok(await at() === '0%', 'Home mostra a casa restaurada');
    ok(/July 2013/.test(await r.getAttribute('aria-valuetext')), 'valor lido em palavras');
    await page.locator('.compare__pair').scrollIntoViewIfNeeded(); const box = await page.locator('.compare__pair').boundingBox(); await page.mouse.move(box.x + box.width * .5, box.y + 100); await page.mouse.down(); await page.mouse.move(box.x + box.width * .8, box.y + 100, { steps: 4 }); await page.mouse.up();
    ok(Math.abs(parseFloat(await at()) - 80) < 1.5, 'arrastar sobre a fotografia');
    await page.close();
  }
  console.log('\nSem JavaScript e movimento reduzido'); {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false }); const page = await c.newPage(); await page.goto(BASE + '/history/');
    ok(await page.locator('.compare figcaption').nth(0).isVisible() && await page.locator('.compare figcaption').nth(1).isVisible(), 'sem JS: as duas fotografias com data');
    ok(!(await page.locator('.compare__range').isVisible()), 'sem JS: controlo escondido'); await c.close();
    const c2 = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); const p2 = await c2.newPage(); await p2.goto(BASE + '/');
    ok(await p2.evaluate(() => document.getAnimations().length === 0 && getComputedStyle(document.querySelector('.portal__ph')).position === 'static'), 'movimento reduzido: sem animações'); await c2.close();
  }
  console.log('\nFoco visível'); {
    const page = await b.newPage({ viewport: { width: 1440, height: 900 } }); await page.goto(BASE + '/'); await page.keyboard.press('Tab');
    ok(await page.evaluate(() => { const a = document.activeElement; return a.classList.contains('skip-link') && a.getBoundingClientRect().top >= 0; }), 'ligação "Skip to content" aparece');
    let ring = true; for (let i = 0; i < 25; i++) { await page.keyboard.press('Tab'); ring &&= await page.evaluate(() => { const a = document.activeElement; return a === document.body || a.id === 'main' || parseFloat(getComputedStyle(a).outlineWidth) >= 2; }); }
    ok(ring, 'anel de foco em 25 paragens seguidas'); await page.close();
  }
}

if (run('intro')) {
  console.log('\nAbertura');
  const open = async (o = {}, path = '/', prep) => { const c = await b.newContext({ viewport: { width: 1440, height: 900 }, ...o }); const p = await c.newPage(); p.reqs = []; p.on('request', (r) => p.reqs.push(r.url())); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message));
    await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
      new MutationObserver(() => { const i = document.querySelector('.intro'); if (i?.classList.contains('is-playing')) window.__t0 ??= performance.now(); if (window.__t0 && !i) window.__t1 ??= performance.now(); }).observe(document, { subtree: true, childList: true, attributes: true }); });
    await prep?.(p); await p.goto(BASE + path, { waitUntil: 'commit' }); return p; };
  const gone = (p, t) => p.waitForFunction(() => document.body && document.readyState !== 'loading' && !document.documentElement.classList.contains('intro-on'), null, { timeout: t }).then(() => true, () => false);
  const playing = (p) => p.waitForFunction(() => document.querySelector('.intro.is-playing'), null, { timeout: 5000 }).then(() => true, () => false);
  const usable = (p) => p.evaluate(() => { const e = document.elementFromPoint(innerWidth / 2, innerHeight / 2); return !e.closest('.intro') && document.querySelector('.hero h1').checkVisibility() && document.querySelector('.hero .btn').contains(document.elementFromPoint(...(({ x, y, width, height }) => [x + width / 2, y + height / 2])(document.querySelector('.hero .btn').getBoundingClientRect()))); });
  await Promise.all([
    (async () => { const p = await open(); ok(await playing(p), 'passa na primeira entrada'); ok(await gone(p, 6000), 'termina sozinha'); const d = await p.evaluate(() => [Math.round(window.__t1 - window.__t0), window.__cls]); ok(d[0] > 2700 && d[0] < 3900, `dura ${d[0]} ms`); ok(d[1] < 0.001, `sem saltos de layout (CLS ${d[1].toFixed(4)})`); ok(await usable(p) && !p.errs.length, 'página utilizável no fim, sem erros');
      ok(p.reqs.some((u) => u.includes('gate-wide')) && !p.reqs.some((u) => u.includes('gate-tall')), 'ecrã deitado pede só o portão largo');
      await p.goto(BASE + '/dining/'); await p.locator('.brand').click(); await p.waitForTimeout(400); ok(!(await p.evaluate(() => document.documentElement.classList.contains('intro-on'))), 'não se repete ao voltar à página inicial'); await p.goto(BASE + '/?intro'); ok(await playing(p), '?intro repete-a para testes'); })(),
    (async () => { const p = await open({}, '/dining/'); await p.locator('.brand').click(); await p.waitForTimeout(400); ok(!(await p.evaluate(() => document.documentElement.classList.contains('intro-on'))) && !p.reqs.some((u) => u.includes('/intro/')), 'quem entra por outra página não a vê nem descarrega'); })(),
    (async () => { const p = await open({}, '/#rooms'); await p.waitForTimeout(500); ok(!(await p.evaluate(() => document.documentElement.classList.contains('intro-on'))), 'não passa ao chegar a uma secção'); })(),
    ...[['tecla', (p) => p.keyboard.press('Tab')], ['clique', (p) => p.mouse.click(700, 300)], ['scroll', (p) => p.mouse.wheel(0, 200)]].map(async ([n, f]) => { const p = await open(); await playing(p); await p.waitForTimeout(300); await f(p); ok(await gone(p, 900), `${n} termina-a logo`); if (n === 'tecla') ok(await p.evaluate(() => document.activeElement.classList.contains('skip-link')), 'teclado não fica preso: Tab chega a "Skip to content"'); }),
    (async () => { const p = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }); ok(await playing(p) && await gone(p, 6000) && await usable(p), 'telemóvel: passa e termina'); ok(p.reqs.some((u) => u.includes('gate-tall')) && !p.reqs.some((u) => u.includes('gate-wide')), 'telemóvel pede só o portão alto'); })(),
    (async () => { const p = await open({ reducedMotion: 'reduce' }); await p.waitForLoadState(); ok(await usable(p) && !p.reqs.some((u) => u.includes('/intro/')), 'movimento reduzido: sem abertura nem descarga'); })(),
    (async () => { const p = await open({ javaScriptEnabled: false }); await p.waitForLoadState(); ok(await p.locator('.hero h1').isVisible() && !(await p.locator('.intro').isVisible()), 'sem JavaScript: página normal'); })(),
    (async () => { const p = await open({}, '/', (p) => p.route('**/intro.js', (r) => r.abort())); await p.waitForLoadState(); await p.waitForTimeout(1900); ok(await usable(p), 'se o script falhar, a página aparece'); })(),
    (async () => { const p = await open({}, '/', (p) => p.route('**/gate-*.avif', (r) => setTimeout(() => r.abort().catch(() => {}), 4000))); await p.waitForLoadState('domcontentloaded'); const t = Date.now(); ok(await gone(p, 2500), `imagem lenta: desiste ao fim de ${Date.now() - t} ms`); ok(await usable(p), 'imagem lenta: página utilizável'); })(),
  ]);
}

if (run('journeys')) {
  console.log('\nPercursos (telemóvel e computador)');
  const J = {
    Reserva: { steps: ['/', '/booking/'], end: `a.btn[href="${site.bookingUrl}"]` },
    Eventos: { steps: ['/', '/events/'], end: 'a[href^="mailto:"][href*="vent"]' },
    Hotel: { steps: ['/', '/rooms-and-stay/'], end: `a.btn[href="${site.bookingUrl}"]` },
    Restaurante: { steps: ['/', '/dining/'], end: '#reserve a[href^="mailto:"][href*="Table%20reservation"]' },
    Herança: { steps: ['/', '/history/', '/location-and-contact/'], end: `a[href="${site.phoneHref}"]` },
    Geral: { steps: ['/', '/location-and-contact/'], end: `a[href="mailto:${site.email}"]` },
  };
  for (const [w, h] of [[390, 844], [1440, 900]]) for (const [name, j] of Object.entries(J)) {
    const page = await b.newPage({ viewport: { width: w, height: h } }); await page.goto(BASE + j.steps[0]); let good = true;
    for (const next of j.steps.slice(1)) {
      // segue uma ligação visível no conteúdo, como um visitante
      const i = await page.evaluate((u) => [...document.querySelectorAll('main a')].findIndex((a) => new URL(a.href).pathname.replace('index.html', '') === u && a.checkVisibility()), next);
      if (i < 0) { good = false; break; }
      await page.locator('main a').nth(i).click(); await page.waitForURL((u) => u.pathname.replace('index.html', '') === next, { timeout: 5000 }).catch(() => { good = false; });
    }
    good &&= await page.locator('main').locator(j.end).first().isVisible(); ok(good, `${name} a ${w}px: ${j.steps.join(' → ')} → ação final visível`); await page.close();
  }
  const page = await b.newPage({ viewport: { width: 390, height: 844 } }); await page.goto(BASE + '/'); ok(!(await page.locator('.bar').isVisible()), 'barra do telemóvel escondida enquanto a entrada tem o seu próprio botão'); await page.evaluate(() => scrollTo({ top: innerHeight * 2, behavior: 'instant' })); await page.locator('.bar a').nth(1).click(); await page.waitForURL(/#reserve/); await page.waitForTimeout(1500); // deslocação suave
  ok(await page.evaluate(() => { const t = document.getElementById('reserve').getBoundingClientRect().top; return location.hash === '#reserve' && t >= 0 && t < 200; }), 'barra do telemóvel "Reserve a table" chega à reserva, sem ficar tapada pelo cabeçalho');
  await page.close();
}

if (run('a11y')) {
  console.log('\naxe-core (WCAG 2.0–2.2 A e AA)');
  let src; try { src = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8'); } catch { console.log('  – axe-core não instalado: npm install --no-save axe-core'); }
  if (src) for (const [w, h] of [[390, 844], [1440, 900]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    await Promise.all(pages.map(async (p) => {
      const page = await ctx.newPage(); await page.goto(BASE + p.path); await page.evaluate(src);
      const v = await page.evaluate(() => axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }).then((r) => r.violations.map((x) => `${x.id} (${x.nodes.length}): ${x.nodes[0].html.slice(0, 90)}`)));
      ok(!v.length, `${w}px ${p.path}${v.length ? ' ← ' + v.join(' | ') : ''}`); await page.close();
    }));
    await ctx.close();
  }
}
await b.close(); server.close();
console.log(`\n${part ?? 'browser'}: ${n - fails}/${n} verificações passaram.`);
process.exit(fails ? 1 : 0);
