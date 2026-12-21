// check-links.mjs — valida os links externos de dist/ com pedidos HTTP reais (GET, segue redirecionamentos).
// Falha em 4xx/5xx; erros de rede são avisos (sem ligação não é falha do site). Uso: node scripts/check-links.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/site.config.mjs';
const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const files = []; (function w(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? w(p) : p.endsWith('.html') && files.push(p); } })(DIST);
const urls = new Set();
for (const f of files) for (const m of readFileSync(f, 'utf8').matchAll(/href="(https?:\/\/[^"]+)"/g)) if (!m[1].startsWith(site.url)) urls.add(m[1]);
let bad = 0, warn = 0;
console.log(`\nLinks externos (${urls.size})`);
for (const u of urls) {
  try {
    const r = await fetch(u, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (link-check)' }, signal: AbortSignal.timeout(25000) });
    const html = r.headers.get('content-type')?.includes('html') ? await r.text() : '';
    const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) ?? [])[1]?.replace(/\s+/g, ' ').trim();
    const good = r.status < 400;
    // Instagram/Facebook respondem 4xx/redirecionam para login a clientes automáticos: aviso, não falha
    const social = /facebook\.com|instagram\.com/.test(u);
    if (!good && social) { warn++; console.log(`  ! ${r.status} ${u} (rede social bloqueia pedidos automáticos)`); }
    else { console.log(`  ${good ? '✓' : '✗'} ${r.status} ${u}${title ? ` — "${title.slice(0, 50)}"` : ''}`); if (!good) bad++; }
  } catch (e) { warn++; console.log(`  ! sem resposta ${u} (${e.cause?.code ?? e.message})`); }
}
console.log(bad ? `\n${bad} link(s) inválido(s).` : `\nLinks externos OK (${warn} aviso(s)).`);
process.exit(bad ? 1 : 0);
