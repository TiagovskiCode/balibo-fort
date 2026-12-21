// build.mjs — gerador estático mínimo (Node + sharp local para imagens).
// Faz: partials (cabeçalho, rodapé, barra de ação), macros de conteúdo, imagens responsivas AVIF/WebP/JPEG,
// concatenação de CSS, cópia de assets, sitemap.xml e robots.txt. Saída em dist/. Ver docs/IMPLEMENTATION_REPORT.md.
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, cpSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, pages } from '../src/site.config.mjs';
import { images } from '../src/images.mjs';
import { buildImages, buildBrandAssets } from './images.mjs';

// BUILD_PREVIEW=1 (GitHub Pages de demonstração): pede aos motores de busca que não indexem.
const PREVIEW = process.env.BUILD_PREVIEW === "1";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const DIST = join(ROOT, 'dist');
const read = (...p) => readFileSync(join(SRC, ...p), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

// ---- Assets (os originais de src/assets/img/official/ não vão para dist: só as versões geradas) ----
const officialDir = join(SRC, 'assets', 'img', 'official');
cpSync(join(SRC, 'assets'), join(DIST, 'assets'), { recursive: true, filter: (s) => !s.startsWith(officialDir) });
rmSync(join(DIST, 'assets', 'css'), { recursive: true, force: true });
mkdirSync(join(DIST, 'assets', 'css'), { recursive: true });
const css = readdirSync(join(SRC, 'assets', 'css')).filter((f) => f.endsWith('.css')).sort()
  .map((f) => `/* ---- ${f} ---- */\n` + read('assets', 'css', f)).join('\n')
  .replaceAll('url(/assets/', 'url(../'); // relativo a assets/css/
writeFileSync(join(DIST, 'assets', 'css', 'main.css'), css);

const imgMeta = await buildImages(DIST);
await buildBrandAssets(DIST);

// ---- Helpers ----
const pageUrl = (lang, id) => {
  const p = pages.find((x) => x.id === id);
  if (!p) throw new Error(`Página desconhecida em {{p:${id}}}`);
  return p.id === '404' ? p.path : lang.prefix + p.path;
};
const ext = (key, e) => imgMeta[key].widths.map((w) => `/assets/img/o/${key}-${w}.${e} ${w}w`).join(', ');
const fallbackW = (key) => { const ws = imgMeta[key].widths; return ws.filter((w) => w <= 1200).pop() ?? ws[0]; };

function picture(key, sizes, { eager = false, alt, high = false } = {}) {
  const info = images[key]; const m = imgMeta[key];
  if (!info) throw new Error(`Imagem desconhecida: ${key}`);
  const a = esc(alt ?? info.alt);
  const load = eager ? `${high ? 'fetchpriority="high" ' : ''}decoding="async"` : 'loading="lazy" decoding="async"';
  return `<picture><source type="image/avif" srcset="${ext(key, 'avif')}" sizes="${sizes}"><source type="image/webp" srcset="${ext(key, 'webp')}" sizes="${sizes}">` +
    `<img src="/assets/img/o/${key}-${fallbackW(key)}.jpg" srcset="${ext(key, 'jpg')}" sizes="${sizes}" width="${m.width}" height="${m.height}" alt="${a}" ${load}></picture>`;
}

const mailto = (topic) => {
  const m = site.mails[topic];
  return `mailto:${site.email}` + (m ? `?subject=${encodeURIComponent(m.subject)}&amp;body=${encodeURIComponent(m.body.replaceAll('\n', '\r\n'))}` : '');
};

// Dados estruturados: só factos confirmados (docs/BUSINESS_RESEARCH.md). Sem preços, horários, avaliações, prémios ou coordenadas.
const address = { '@type': 'PostalAddress', streetAddress: 'Balibó Fort', addressLocality: 'Balibó', addressRegion: 'Bobonaro', addressCountry: 'TL' };
function jsonld(p) {
  const id = (x) => `${site.url}/#${x}`;
  const graph = [];
  const common = { address, telephone: site.phone, email: site.email };
  const restaurant = { '@type': 'Restaurant', '@id': id('restaurant'), name: 'Restaurant at Balibó Fort Hotel', url: `${site.url}/dining/`, servesCuisine: ['Timorese', 'International'], acceptsReservations: true, image: `${site.url}/assets/img/o/terrace-1200.jpg`, ...common };
  if (['home', 'location-and-contact', 'rooms-and-stay', 'booking'].includes(p.id)) graph.push({
    '@type': 'Hotel', '@id': id('hotel'), name: site.name, alternateName: 'Balibo Fort Hotel', url: `${site.url}/`, image: site.url + site.ogImage, ...common,
    numberOfRooms: 8, hasMap: site.mapsUrl, sameAs: [site.facebook, site.instagram],
    amenityFeature: ['Swimming pool', 'Restaurant', 'Bar', 'Free breakfast', 'Free internet', 'Free parking', 'Air conditioning', 'Non-smoking rooms'].map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    containsPlace: { '@id': id('restaurant') },
  }, restaurant);
  if (p.id === 'dining') graph.push({ ...restaurant, containedInPlace: { '@type': 'Hotel', '@id': id('hotel'), name: site.name, url: `${site.url}/`, address } });
  if (p.id !== 'home' && p.id !== '404') graph.push({ '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
    { '@type': 'ListItem', position: 2, name: p.nav ?? p.short, item: site.url + p.path }] });
  return graph.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>` : '';
}

function macros(html, lang, ctx) {
  for (let i = 0; i < 4; i++) { const next = macrosOnce(html, lang, ctx); if (next === html) break; html = next; }
  return html;
}
function macrosOnce(html, lang, ctx) {
  return html.replace(/\{\{(\w+)(?::((?:(?!\{\{)[^}])*))?\}\}/g, (m, name, arg) => {
    const a = (arg ?? '').split('|').map((s) => s.trim());
    switch (name) {
      case 'siteName': return site.name;
      case 'bookingUrl': return site.bookingUrl;
      case 'phone': return site.phone;
      case 'phoneHref': return site.phoneHref;
      case 'email': return site.email;
      case 'facebook': return site.facebook;
      case 'instagram': return site.instagram;
      case 'mapsUrl': return site.mapsUrl;
      case 'year': return String(new Date().getFullYear());
      case 'root': return lang.prefix + '/';
      case 'engine': return `<a class="btn ${a[1] ?? ''}" href="${site.bookingUrl}" target="_blank" rel="noopener" data-book>${a[0]}<span class="visually-hidden"> (opens in a new tab)</span></a>`; // {{engine:Etiqueta}} — motor de reservas oficial
      case 'p': return pageUrl(lang, a[0]);
      case 'mailto': return mailto(a[0]);
      case 'mail': { const [label, topic, cls = 'btn'] = a; return `<a class="${cls}" href="${mailto(topic)}">${label}</a>`; } // {{mail:Etiqueta|room/table/event|classes}}
      case 'pic': { // {{pic:key|sizes|eager}} → <picture> sem moldura
        const [key, sizes = '100vw', mode = ''] = a;
        return picture(key, sizes, { eager: mode === 'eager', high: mode === 'eager' });
      }
      case 'img': { // {{img:key|proporção|sizes|eager|posição|classes}} → fotografia com proporção fixa (sem salto de layout)
        const [key, ratio = '3/2', sizes = '(min-width: 60rem) 50vw, 100vw', mode = '', pos = '', cls = ''] = a;
        return `<div class="ph ${cls}" style="--ratio:${ratio}${pos ? `;--pos:${pos}` : ''}">${picture(key, sizes, { eager: mode === 'eager', high: mode === 'eager' })}</div>`;
      }
      case 'gi': { // {{gi:key|w2}} → fotografia da galeria que abre o visualizador
        const [key, cls = ''] = a;
        const n = ++ctx.gi;
        const info = images[key]; const ws = imgMeta[key].widths;
        const full = `/assets/img/o/${key}-${ws.filter((w) => w <= 1600).pop() ?? ws[ws.length - 1]}.webp`;
        return `<li class="${cls}"><button type="button" class="gallery-item" data-lightbox data-full="${full}" data-alt="${esc(info.alt)}" data-caption="${esc(info.cap)}" aria-label="Enlarge photograph ${n}: ${esc(info.cap)}"><span class="ph">${picture(key, cls.includes('w2') ? '(min-width: 60rem) 50vw, 100vw' : '(min-width: 60rem) 25vw, 50vw')}</span></button></li>`;
      }
      default: return m;
    }
  });
}

// Caminhos relativos para o site abrir a partir de qualquer pasta (Live Server na raiz do projeto ou duplo clique).
// Ligações a pastas levam "index.html". A 404 fica absoluta porque é servida em qualquer profundidade.
function relativize(html, outFile) {
  const up = '../'.repeat(relative(DIST, outFile).split(sep).length - 1);
  const rel = (u) => {
    const [, path, tail] = u.match(/^\/([^?#]*)(.*)$/);
    return up + (path === '' || path.endsWith('/') ? path + 'index.html' : path) + tail;
  };
  return html
    .replace(/(\s(?:href|src|data-full|data-wide|data-tall|data-sky)=")(\/(?!\/)[^"]*)"/g, (m, a, u) => `${a}${rel(u)}"`)
    .replace(/(\ssrcset=")([^"]*)"/g, (m, a, list) => `${a}${list.split(', ').map((s) => (s.startsWith('/') ? rel(s) : s)).join(', ')}"`);
}

// Corre antes de pintar: marca que há JavaScript e decide se a abertura passa (só na página inicial, só na primeira entrada
// da sessão, nunca com movimento reduzido nem quando se chega a uma secção). ?intro repete-a para testes.
const INTRO_HEAD = (home) => `<script>(function(d,w){var c=d.documentElement.classList,s=0;c.add('js');try{s=sessionStorage.balibo;sessionStorage.balibo=1}catch(e){s=1}${home ? `if((/[?&]intro\\b/.test(location.search)||(!s&&!location.hash))&&!w.matchMedia('(prefers-reduced-motion: reduce)').matches){c.add('intro-on');var l=d.createElement('link');l.rel='preload';l.as='image';l.href='assets/img/intro/gate-'+(w.innerWidth>w.innerHeight?'wide':'tall')+'.avif';d.head.appendChild(l)}` : ''}})(document,window)</script>`;

function build(lang) {
  const layout = read('partials', 'layout.html');
  const navPages = pages.filter((p) => p.nav);
  const footPages = pages.filter((p) => (p.nav || p.short) && p.id !== 'home');
  for (const p of pages) {
    const ctx = { gi: 0 };
    const url = pageUrl(lang, p.id);
    const navitems = navPages.map((n) => {
      const cur = n.id === p.id ? ' aria-current="page"' : '';
      return `        <li><a href="${pageUrl(lang, n.id)}"${cur}>${n.nav}</a></li>`;
    }).join('\n');
    const footernav = footPages.map((n) => `        <li><a href="${pageUrl(lang, n.id)}">${n.nav ?? n.short}</a></li>`).join('\n');

    const content = macros(read('content', lang.code, `${p.file}.html`), lang, ctx);
    const header = macros(read('partials', 'header.html'), lang, ctx).replace('{{navitems}}', navitems);
    const footer = macros(read('partials', 'footer.html'), lang, ctx).replace('{{footernav}}', footernav);
    const bookbar = p.id === '404' ? '' : macros(read('partials', 'bookbar.html'), lang, ctx);
    const scripts = ['main', ...(p.scripts ?? [])].map((s) => `<script src="/assets/js/${s}.js" defer></script>`).join('\n');
    const canonical = site.url + url;
    const vars = {
      lang: lang.code, title: esc(p.title), description: esc(p.description), canonical,
      robots: (p.noindex || PREVIEW) ? '<meta name="robots" content="noindex, follow">' : '',
      siteName: esc(site.name), locale: lang.locale, ogImage: site.url + site.ogImage,
      id: p.id, jsonld: jsonld(p), over: p.over ? ' class="is-over"' : '', introhead: INTRO_HEAD(p.id === 'home'),
      header, footer, bookbar, scripts, content,
    };
    let out = layout.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vars && k !== 'content' ? vars[k] : m));
    out = out.replace('{{content}}', () => content);
    const outFile = p.id === '404' ? join(DIST, '404.html') : join(DIST, lang.prefix, p.path, 'index.html');
    mkdirSync(dirname(outFile), { recursive: true });
    // A 404 é servida em qualquer profundidade, por isso fica com caminhos absolutos; no GitHub Pages o site vive
    // numa subpasta (BASE_PATH=/balibo-fort), que tem de entrar nesses caminhos.
    const base = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
    const abs = (h) => h.replace(/(\s(?:href|src|srcset|data-full|data-wide|data-tall|data-sky)=")\/(?!\/)/g, `$1${base}/`);
    writeFileSync(outFile, p.id === '404' ? (base ? abs(out) : out) : relativize(out, outFile));
  }
}

const langs = site.languages.filter((l) => l.enabled);
langs.forEach(build);

// ---- sitemap.xml & robots.txt ----
const today = new Date().toISOString().slice(0, 10);
const urls = langs.flatMap((l) => pages.filter((p) => p.sitemap !== false).map((p) =>
  `  <url><loc>${site.url}${pageUrl(l, p.id)}</loc><lastmod>${today}</lastmod><priority>${p.priority.toFixed(1)}</priority></url>`));
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
writeFileSync(join(DIST, 'robots.txt'), PREVIEW ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

console.log(`Build concluído: ${pages.length} páginas × ${langs.length} idioma(s), ${Object.keys(images).length} fotografias → dist/`);
