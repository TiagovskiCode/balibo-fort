// test.mjs — verificações estáticas sobre dist/ (executar depois de `npm run build`).
// Links internos, ids únicos, alt em imagens, metadados por página, sitemap/robots, contraste dos tokens,
// ausência de formulários, marcador de reserva pendente.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, pages } from '../src/site.config.mjs';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
let fails = 0, checks = 0;
const ok = (c, msg) => { checks++; if (!c) { fails++; console.error('  ✗ ' + msg); } };
const section = (t) => console.log('\n' + t);

const fileFor = (url) => {
  const u = url.split('#')[0].split('?')[0];
  if (u.endsWith('/')) return join(DIST, u, 'index.html');
  return join(DIST, u);
};
// resolve uma ligação (relativa ou absoluta) a partir do ficheiro que a contém
const abs = (u, name) => { const x = new URL(u, 'http://x/' + name); return x.pathname + x.hash; };
const htmlFiles = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && htmlFiles.push(p); } })(DIST);
const rel = (p) => p.slice(DIST.length + 1).replace(/\\/g, '/');
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, 'i')) ?? [])[1];

section(`Páginas (${htmlFiles.length})`);
ok(htmlFiles.length === pages.length, `número de ficheiros HTML (${htmlFiles.length}) ≠ páginas configuradas (${pages.length})`);

const idsByFile = {};
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8');
  const name = rel(f);
  const page = pages.find((p) => (p.id === '404' ? '404.html' : (p.path === '/' ? 'index.html' : p.path.slice(1) + 'index.html')) === name);
  ok(!!page, `${name}: não corresponde a nenhuma página da configuração`);

  // Metadados
  const title = (html.match(/<title>([^<]+)<\/title>/) ?? [])[1];
  ok(title && title.length > 10 && title.length <= 70, `${name}: <title> em falta ou fora de 10–70 caracteres (${title?.length})`);
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) ?? [])[1];
  ok(desc && desc.length > 20 && desc.length <= 200, `${name}: meta description em falta ou fora de 20–200 caracteres`);
  ok(/<link rel="canonical" href="https?:\/\/[^"]+"/.test(html), `${name}: canonical em falta`);
  for (const og of ['og:title', 'og:description', 'og:url', 'og:type', 'og:image', 'og:site_name']) ok(html.includes(`property="${og}"`), `${name}: ${og} em falta`);
  ok(/<html lang="[a-z-]+"/.test(html), `${name}: lang em falta`);
  ok(/<meta name="viewport"/.test(html), `${name}: viewport em falta`);
  ok((html.match(/<h1[\s>]/g) ?? []).length === 1, `${name}: deve ter exatamente um <h1>`);
  ok(/<main id="main"/.test(html), `${name}: <main id="main"> em falta`);
  ok(page?.noindex ? html.includes('noindex') : !html.includes('noindex'), `${name}: robots noindex incoerente`);
  ok(!/\{\{\w/.test(html), `${name}: macros por resolver ({{ }})`);
  ok(!/<form[\s>]/i.test(html) && !/<input(?![^>]*type="range")/i.test(html), `${name}: não deve haver formulários nem campos de dados`);

  // ids únicos
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((v, i) => ids.indexOf(v) !== i);
  ok(dup.length === 0, `${name}: ids duplicados: ${[...new Set(dup)].join(', ')}`);
  idsByFile[name] = new Set(ids);

  // imagens: alt presente; não-vazio exceto decorativas dentro de .hero__media
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  for (const t of imgs) {
    const alt = attr(t, 'alt');
    const raw = attr(t, 'src');
    const src = raw && !raw.startsWith('data:') ? abs(raw, name) : raw;
    ok(alt !== undefined, `${name}: <img ${src}> sem atributo alt`);
    ok(attr(t, 'width') && attr(t, 'height'), `${name}: <img ${src}> sem width/height (CLS)`);
    if (src === '/assets/img/logo-white.png') ok(alt === '' && /class="brand" href="[^"]*" aria-label=/.test(html), `${name}: logótipo deve ser decorativo dentro de ligação com aria-label`); else if (!src?.startsWith('data:')) { ok(alt && alt.length >= 8, `${name}: <img ${src}> sem alt descritivo`); ok(!!attr(t, 'srcset') || !src?.startsWith('/assets/img/o/'), `${name}: <img ${src}> sem srcset`); }
    if (src?.startsWith('/')) ok(existsSync(fileFor(src)), `${name}: imagem inexistente ${src}`);
  }
  // botões só com ícone têm nome acessível
  for (const m of html.matchAll(/<button\b[^>]*>/g)) ok(/aria-label=|aria-labelledby=/.test(m[0]) || /<button[^>]*>[^<]*[A-Za-z]/.test(html.slice(m.index, m.index + 300)), `${name}: botão sem nome acessível`);
  // Reservas: "Book a room" leva à página de reservas do site; os botões data-book levam ao motor oficial, em nova aba
  const bookLinks = [...html.matchAll(/<a\b[^>]*>\s*Book a room[\s\S]*?<\/a>/g)].map((m) => m[0]);
  ok(bookLinks.length >= 1, `${name}: sem botão "Book a room"`);
  for (const l of bookLinks) ok(/href="[^"]*booking\/(index\.html)?"/.test(l), `${name}: "Book a room" não leva à página de reservas`);
  const engine = [...html.matchAll(/<a\b[^>]*data-book[^>]*>/g)].map((m) => m[0]);
  if (['booking', 'rooms-and-stay'].includes(page?.id)) ok(engine.length >= 1, `${name}: sem ligação ao motor de reservas`);
  for (const l of engine) ok(l.includes(`href="${site.bookingUrl}"`) && /target="_blank"/.test(l) && /rel="noopener"/.test(l), `${name}: ligação ao motor de reservas errada`);
  ok(!/Book Now/i.test(html), `${name}: texto "Book Now" antigo`);
  ok(!/PENDING/i.test(html) && !/pending\.invalid/.test(html), `${name}: marcador PENDING no HTML`);
  ok(/<title>[^<]+ \| Balibó Fort Hotel<\/title>/.test(html), `${name}: <title> fora do formato "Página | Balibó Fort Hotel"`);
  for (const m of html.matchAll(/<a\b[^>]*href="(https?:[^"]+)"[^>]*>/g)) if (!m[1].startsWith(site.url)) ok(/target="_blank"/.test(m[0]) && /rel="noopener"/.test(m[0]), `${name}: link externo sem target/rel: ${m[1]}`);
  ok(!/placeholder|lorem ipsum/i.test(html), `${name}: referência a placeholder`);
  // a mesma fotografia não se repete dentro de uma página
  const keys = imgs.map((t) => (attr(t, 'src') ?? '').match(/\/o\/(.+)-\d+\.jpg/)?.[1]).filter(Boolean);
  ok(new Set(keys).size === keys.length, `${name}: fotografia repetida (${keys.filter((k, i) => keys.indexOf(k) !== i)})`);
  // dados estruturados: JSON válido e sem campos por confirmar
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  ok(page?.id === '404' ? ld.length === 0 : ld.length === 1, `${name}: JSON-LD em falta ou a mais`);
  for (const j of ld) { let d; try { d = JSON.parse(j); } catch { /* inválido */ } ok(d?.['@graph']?.length, `${name}: JSON-LD inválido`); ok(!/aggregateRating|review|priceRange|openingHours|starRating|award|"geo"|hasMenu/i.test(j), `${name}: JSON-LD com dados não confirmados`); }
  // hierarquia de títulos sem saltos
  const hs = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  ok(hs[0] === 1 && hs.every((x, i) => !i || x - hs[i - 1] <= 1), `${name}: títulos com salto de nível (${hs.join(',')})`);
}

section('Links internos e recursos');
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8'); const name = rel(f);
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(u)) { if (u.startsWith('mailto:')) ok(u === `mailto:${site.email}` || (u.startsWith(`mailto:${site.email}?subject=`) && u.includes('&amp;body=')), `${name}: mailto inesperado ${u}`); if (u.startsWith('tel:')) ok(u === site.phoneHref, `${name}: tel inesperado ${u}`); if (u.startsWith(site.url) && !u.includes('canonical')) { /* canonical/og: validado abaixo */ } continue; }
    if (u.startsWith('#')) { ok(idsByFile[name].has(u.slice(1)) || u === '#', `${name}: âncora ${u} sem alvo`); continue; }
    ok(name === '404.html' ? u.startsWith('/') : !u.startsWith('/'), `${name}: tipo de caminho inesperado (${u})`);
    const target = fileFor(abs(u, name));
    ok(existsSync(target), `${name}: link quebrado ${u}`);
    const hash = u.split('#')[1];
    if (hash && existsSync(target)) ok(readFileSync(target, 'utf8').includes(`id="${hash}"`), `${name}: âncora ${u} sem alvo`);
  }
  // canonical / og:url coerentes com a própria página
  const canon = (html.match(/rel="canonical" href="([^"]+)"/) ?? [])[1];
  ok(canon?.startsWith(site.url), `${name}: canonical fora do domínio configurado`);
}

section('Sitemap & robots');
const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const expected = pages.filter((p) => p.sitemap !== false).map((p) => site.url + p.path);
ok(expected.every((e) => locs.includes(e)), `sitemap: faltam URLs (${expected.filter((e) => !locs.includes(e)).join(', ')})`);
ok(locs.length === expected.length, `sitemap: ${locs.length} URLs ≠ ${expected.length} esperados`);
ok(!locs.some((l) => l.includes('404')), 'sitemap: 404 não deve constar');
ok(locs.every((l) => existsSync(fileFor(l.replace(site.url, '')))), 'sitemap: URL sem página correspondente');
const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
ok(robots.includes(`Sitemap: ${site.url}/sitemap.xml`), 'robots.txt sem Sitemap');
ok(existsSync(join(DIST, 'assets/img/favicon-32.png')) && existsSync(join(DIST, 'assets/img/apple-touch-icon.png')), 'favicon em falta');
for (const f of ['assets/css/main.css', 'assets/js/main.js', 'assets/js/lightbox.js', 'robots.txt', 'sitemap.xml']) ok(!/PENDING/i.test(readFileSync(join(DIST, f), 'utf8')), `${f}: contém PENDING`);
for (const f of ['gate-wide', 'gate-tall', 'sky']) ok(statSync(join(DIST, `assets/img/intro/${f}.avif`), { throwIfNoEntry: false })?.size < 130e3, `abertura: ${f}.avif em falta ou acima de 130 KB`);
ok(existsSync(fileFor(site.ogImage)), `og:image em falta (${site.ogImage})`);

section('Contraste dos tokens (WCAG AA)');
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const token = Object.fromEntries([...readFileSync(join(DIST, 'assets/css/main.css'), 'utf8').matchAll(/--([a-z-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));
const pairs = [['ink', 'lime', 4.5], ['ink', 'lime-worn', 4.5], ['lichen', 'lime', 4.5], ['lichen', 'lime-worn', 4.5], ['lime', 'basalt', 4.5], ['lime', 'moss', 4.5], ['lime', 'timber', 4.5], ['mist', 'basalt', 4.5], ['mist', 'moss', 4.5], ['mist', 'timber', 4.5],
  ['lime', 'tile', 4.5], ['lime', 'tile-deep', 4.5], ['tile', 'lime', 3], ['tile', 'lime-worn', 3], ['glow', 'basalt', 3], ['glow', 'moss', 3], ['glow', 'timber', 3]].map(([x, y, m]) => [token[x], token[y], m, `${x} / ${y}`]);
for (const [a, b, min, label] of pairs) { const r = cr(a, b); ok(r >= min, `contraste ${label}: ${r.toFixed(2)} < ${min}`); console.log(`  ${r >= min ? '✓' : '✗'} ${label}: ${r.toFixed(2)}`); }

console.log(`\n${checks - fails}/${checks} verificações passaram.`);
if (fails) { console.error(`${fails} falha(s).`); process.exit(1); }
console.log('TODOS OS TESTES ESTÁTICOS PASSARAM');
