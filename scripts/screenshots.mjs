// screenshots.mjs — primeira vista e página completa a 1440 e 390 px, menu e visualizador → docs/screenshots/*.jpg
import { launch } from './browser.mjs'; import { startServer } from './serve.mjs'; import { pages } from '../src/site.config.mjs'; import { mkdirSync } from 'node:fs';
const OUT = 'docs/screenshots'; mkdirSync(OUT, { recursive: true });
const server = await startServer(4174); const BASE = 'http://127.0.0.1:4174'; const b = await launch(); const b2 = await launch(); const jpg = { type: 'jpeg', quality: 80 };
// uma página de cada vez por browser: separadores em segundo plano não carregam as imagens "lazy"
await Promise.all([[b, 1440, 900], [b2, 390, 844]].map(async ([br, w, h]) => {
  const ctx = await br.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' }); 
  for (const p of pages) {
    const g = await ctx.newPage(); await g.goto(BASE + p.path); await g.waitForTimeout(400); await g.screenshot({ path: `${OUT}/${p.id}-${w}.jpg`, ...jpg });
    await g.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); } await Promise.race([Promise.all([...document.images].map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 4000))]); scrollTo(0, 0); });
    await g.addStyleTag({ content: '.head,.bar{position:absolute!important}.bar{display:none!important}' }); await g.screenshot({ path: `${OUT}/${p.id}-${w}-full.jpg`, fullPage: true, ...jpg }); await g.close();
  } await ctx.close();
}));
const m = await b.newPage({ viewport: { width: 390, height: 844 } }); await m.goto(BASE + '/'); await m.keyboard.press('Escape'); await m.click('.nav-toggle'); await m.waitForTimeout(500); await m.screenshot({ path: `${OUT}/menu-390.jpg`, ...jpg });
const g = await b.newPage({ viewport: { width: 1440, height: 900 } }); await g.goto(BASE + '/gallery/'); await g.locator('[data-lightbox]').first().click(); await g.waitForTimeout(600); await g.screenshot({ path: `${OUT}/viewer-1440.jpg`, ...jpg });
await b.close(); await b2.close(); server.close(); console.log('Capturas em', OUT);
