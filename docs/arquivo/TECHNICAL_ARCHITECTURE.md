# Arquitetura técnica

## Stack
HTML5 + CSS3 + JavaScript (ES2020) puros, mobile-first. Sem framework, sem bundler, sem runtime dependencies.

## Porquê um build mínimo (e só esse)
Header, footer, CTA global e navegação repetem-se em 10 páginas (e futuramente em /pt/ e /tet/). Copiá-los à mão é fonte de erros (links desalinhados, `aria-current` errado). Um único script Node **sem dependências** (`scripts/build.mjs`, ~120 linhas) resolve: partials, macros de conteúdo (`{{pending:…}}`, `{{ph:…}}`, `{{p:id}}`), concatenação de CSS, cópia de assets, `sitemap.xml` e `robots.txt`. A saída (`dist/`) é HTML/CSS/JS estáticos, hospedável em qualquer lado. Não há transpilação nem minificação: o código servido é o código escrito (inspecionável e editável, como o Tiago trabalha).
Otimização de imagens: **ainda não necessária** (só há SVG leves). Quando chegarem fotografias oficiais, acrescentar `sharp` como devDependency local para gerar WebP/AVIF + `srcset` (ver DECISIONS D-06).

## Estrutura
```
src/
  site.config.mjs        nome, domínio (PENDING), bookingUrl (PENDING), idiomas, lista de páginas + metadados
  partials/              layout, header, footer, ctaband
  content/en/*.html      conteúdo por página (um diretório por idioma)
  assets/css/01..05-*.css  tokens → base → layout → componentes → secções (concatenados em main.css)
  assets/js/main.js      menu mobile, header ao scroll, reveal
  assets/js/lightbox.js  só carregado em /gallery/
  assets/img/            placeholders SVG, favicon, og-default.png
scripts/                 build, serve, test (estático), test-browser, screenshots, make-og, browser (Edge/Chrome local)
dist/                    saída (ignorada no git)
docs/                    documentação e capturas
```

## Preparação multilingue (sem seletor)
`site.languages` define `{code, prefix, locale, enabled}`. Hoje só `en` (prefixo vazio). Para ativar português: criar `src/content/pt/`, acrescentar `{code:'pt', prefix:'/pt', enabled:true}` — o build já gera `dist/pt/…`, URLs, canonical e sitemap por idioma. Falta (futuro): `hreflang`, traduções de partials/nav e seletor de idioma — deliberadamente **não** implementados.

## Reservas
`site.bookingUrl = '/booking/'` (página interna que declara o destino pendente). Todos os "Book Now" têm `data-pending="booking-url"` (o teste garante). Para ligar o sistema oficial: alterar **um** valor em `site.config.mjs` e remover o aviso na página Booking.

## SEO/metadados
`<title>`, description, canonical, Open Graph (+ Twitter card), `lang`, robots `noindex` na 404, sitemap, robots.txt, favicon SVG. `og-default.png` é um cartão tipográfico (não fotografia). Domínio atual: `https://balibo-fort.pending.invalid` (reservado, nunca resolve) até haver domínio oficial. JSON-LD **não** incluído (exigiria morada/contactos confirmados).

## Acessibilidade
Skip link, landmarks, um `h1` por página, foco visível, menu com `aria-expanded`/Esc/foco preso/`inert`, lightbox em `<dialog>` modal com teclado completo, `prefers-reduced-motion`, contrastes AA verificados por teste.

## Fontes
Google Fonts (Cormorant Garamond + Hanken Grotesk) com `display=swap` e fallbacks de sistema próximos. Trade-off documentado em DECISIONS D-04 (self-hosting recomendado antes do lançamento por RGPD/desempenho).
