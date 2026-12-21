// lighthouse.mjs — mede páginas em sequência (em paralelo os valores ficam falseados).
// Uso: node scripts/lighthouse.mjs <pasta dist> <etiqueta> [ids separados por vírgula] [mobile|desktop]. Requer: npm install --no-save lighthouse
import { createServer } from 'node:http'; import { existsSync, readFileSync, statSync, mkdirSync, appendFileSync } from 'node:fs'; import { join, extname } from 'node:path';
import lighthouse, { desktopConfig } from 'lighthouse'; import { chromium } from 'playwright-core'; import { findBrowser } from './browser.mjs';
const [root, tag, ids = 'home', form = 'mobile'] = process.argv.slice(2);
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.avif': 'image/avif', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const s = createServer((q, r) => { let f = join(root, decodeURIComponent(q.url.split('?')[0])); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[extname(f)] ?? 'application/octet-stream', 'cache-control': 'max-age=31536000' }); r.end(readFileSync(f)); }).listen(0, '127.0.0.1');
await new Promise((r) => s.once('listening', r)); const port = s.address().port; const dbg = 9300 + Math.floor(Math.random() * 500);
const b = await chromium.launch({ executablePath: findBrowser(), args: [`--remote-debugging-port=${dbg}`] });
mkdirSync('.cache/lh', { recursive: true });
for (const id of ids.split(',')) {
  const r = await lighthouse(`http://127.0.0.1:${port}/${id === 'home' ? '' : id + '/'}`, { port: dbg, logLevel: 'error', output: 'json' }, form === 'desktop' ? desktopConfig : undefined);
  const { categories: c, audits: a } = r.lhr; const sc = (k) => Math.round(c[k].score * 100);
  const bad = Object.values(a).filter((x) => x.score !== null && x.score < 0.9 && !['numeric', 'metricSavings'].includes(x.scoreDisplayMode)).map((x) => x.id).join(' ');
  const line = `| ${tag} | ${id} | ${form} | ${sc('performance')} | ${sc('accessibility')} | ${sc('best-practices')} | ${sc('seo')} | ${a['largest-contentful-paint'].displayValue} | ${a['cumulative-layout-shift'].displayValue} | ${a['total-blocking-time'].displayValue} | ${Math.round(a['total-byte-weight'].numericValue / 1024)} KB |`;
  console.log(line, bad); appendFileSync('.cache/lh/results.md', line + '\n');
}
await b.close(); s.close();
