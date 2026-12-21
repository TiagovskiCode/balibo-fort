# Estado do projeto

Estados: planeado · em execução · executado · testado · auditado · aprovado · pendente.
Ronda 1: `session_01G8SsYiCEio61nj1jjsBPoT`. **Ronda 2 (esta atualização): Developer & QA, `session_01G8SsYhkc7UDQPYoQjZaJpA`** (16-12-2026). Nada está ainda *auditado* nem *aprovado*; a auditoria independente segue em sessão separada.

| # | Entrega | Ficheiros principais | Testes | Estado |
|---|---|---|---|---|
| 1 | Stack, build mínimo, .gitignore (inclui install.cmd), scripts | `package.json`, `.gitignore`, `scripts/build.mjs`, `serve.mjs`, `browser.mjs`, `src/site.config.mjs` | build corre; 975 verificações estáticas | **testado** |
| 2 | Documentação | `docs/*.md` (8 pedidos + 2 lugares reservados) | revisão manual | **executado** |
| 3 | Design system (tokens, tipografia, componentes, movimento, foco) | `src/assets/css/01–05*.css`, `docs/DESIGN_SYSTEM.md` | contraste AA (8 pares), reduced-motion, foco; inspeção visual nas capturas | **testado** (qualidade visual: revista por mim, **não** aprovada) |
| 4 | Estrutura global: header, menu mobile, footer, CTA, 404, favicon, robots, sitemap, metadados/OG | `src/partials/*`, `main.js`, `dist/sitemap.xml`, `robots.txt`, `og-default.png` | menu: aria-expanded, Esc, foco preso, foco devolvido, inert; metadados por página; sitemap | **testado** |
| 5 | 10 páginas com conteúdo final (EN-GB), sem marcadores | `src/content/en/*.html`, `src/site.config.mjs` | 1548 estáticos; 0 `PENDING` em `dist/` | **testado** |
| 6 | Galeria + lightbox acessível | `gallery.html`, `lightbox.js`, CSS | setas, Home/End, Esc, foco preso/devolvido, alt (browser real) | **testado** |
| 7 | Testes + capturas | `scripts/test.mjs`, `test-browser.mjs`, `screenshots.mjs`, `docs/screenshots/` | `npm test`: 1548/1548 + 56/56 (Edge) + 56/56 (Firefox) + links externos 4/4 | **testado** |
| 8 | Conteúdo da pesquisa/estratégia integrado e re-verificado nos sites oficiais | `docs/OFFICIAL_RESEARCH.md`, `DIGITAL_STRATEGY.md`, `CONTENT_INVENTORY.md` | revisão manual | **executado** |
| 8a | Fotografia oficial (27 ficheiros) com AVIF/WebP/JPEG responsivos, alt, lazy | `scripts/images.mjs`, `src/images.mjs`, `docs/ASSET_SOURCES.md` | width/height/srcset/alt testados | **testado** (licenças por confirmar) |
| 8b | Reservas ligadas ao motor oficial (nova aba, noopener, barra fixa mobile) | `site.config.mjs`, `partials/` | testes + HTTP 200 | **testado** (fluxo por confirmar à mão) |
| 8c | Fontes self-hosted, Firefox e Lighthouse | `docs/lighthouse/`, `QA_REPORT.md` | Edge 56/56, Firefox 56/56, A11y/BP/SEO 100 | **testado** |
| 8d | Revisão visual v2 (1440/820/390) | `docs/screenshots/v2/` | revisão minha | **executado** (não aprovado) |
| 9 | Auditoria independente | — | — | **planeado** |
| 10 | Commit / push / deploy | — | — | **proibido nesta fase** |
