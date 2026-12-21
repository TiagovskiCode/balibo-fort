# Relatório de QA — ronda 2

Data: 16-12-2026 · Sessão: `session_01G8SsYhkc7UDQPYoQjZaJpA` (Developer & QA, ronda 2) · Windows 11, Node 24, Microsoft Edge 159 (headless) e Firefox (Playwright, instalado só no projeto).
Comando: `npm test` = build + `test.mjs` (estáticos) + `test-browser.mjs` + `check-links.mjs`.

## Resultados
- **Estáticos: 1548/1548.** Novos nesta ronda: nenhum `PENDING`/`pending.invalid`/"placeholder"/"Book Now" em `dist/` (HTML, CSS, JS, robots, sitemap); todos os "Book your stay" apontam para o motor oficial com `target="_blank" rel="noopener"`; todos os links externos têm `target`/`rel`; `mailto:`/`tel:` só os oficiais; todas as imagens com `width`/`height`, `alt` descritivo e `srcset`; `<title>` no formato "Página | Balibó Fort Hotel"; logótipo decorativo só dentro de link com `aria-label`; contraste AA (8 pares).
- **Browser Edge: 56/56** (3 viewports × 10 páginas sem erros de consola nem overflow; 404 com HTTP 404; menu mobile com foco preso/Esc/inert; menu desktop; lightbox com 24 imagens; reduced-motion; foco visível).
- **Firefox: 56/56** (mesmo teste: `PLAYWRIGHT_BROWSERS_PATH=./.browsers BROWSER=firefox node scripts/test-browser.mjs`; instalar com `PLAYWRIGHT_BROWSERS_PATH=./.browsers npx playwright-core install firefox`).
- **Links externos (HTTP real): 4/4 com 200** — motor de reservas, Facebook, Instagram, Google Maps.
- **Lighthouse local** (CLI `lighthouse` com `npm install --no-save`, Edge headless; `docs/lighthouse/SUMMARY.md`): Acessibilidade, Boas práticas e SEO **100** nas 10 páginas medidas; CLS **0**; Performance mobile (throttling por omissão) **77–98**, desktop (Home) **100**. A Performance mais baixa (The Hotel 77, Gallery 82, Dining 85) vem de TBT elevado sob CPU ×4; LCP 0,9–2,1 s. Não otimizado além disto; resultados de laboratório variam entre corridas.

## Reservas — ressalva
O motor `book-directonline.com/properties/baliboforthoteldirect2` devolve **HTTP 200** (≈68 KB), mas o `<title>` é só um BOM (vazio) e, em Edge e Firefox headless, `body.innerText` vem vazio (provavelmente renderização no cliente). **Não consegui confirmar visualmente que o fluxo de reserva funciona.** Ligação mantida; pendência no item 1 de PENDING_CONFIRMATIONS.

## Defeitos encontrados nesta ronda e corrigidos
1. Colunas de texto/imagem trocadas na grelha (secções com texto primeiro): imagem caía para a linha seguinte (visto na Home) → `.split--text-first`, `.grid--halves`, `grid-row: 1`.
2. Título do hero sobre foto clara pouco legível → gradiente lateral adicional.
3. Coluna de texto demasiado estreita (títulos em 4 linhas) → 5 colunas.
4. Cartões de 3 em 2 colunas deixavam órfão em tablet → 3 colunas desde 48 rem.
5. Heroes das páginas Booking/Gallery com fotos de 960 px ampliadas e desfocadas → trocados por fotos de 2560 px.
6. Logótipo sem alt falhava o teste de alt → teste distingue logótipo decorativo em link com `aria-label`.
7. Navegação com 8 ligações + botão não cabe antes dos 1280 px → hambúrguer abaixo de 80 rem.

## Limitações / não verificado
- **Leitor de ecrã: não testado** (NVDA/VoiceOver/TalkBack). A semântica ARIA, foco e contraste foram verificados por testes automáticos e revisão; a experiência auditiva não foi ouvida.
- Safari/WebKit não testado. Nenhum dispositivo físico.
- Lighthouse = laboratório, não campo.
- Fotografias de 550–960 px (várias) ficam abaixo do ideal em ecrãs retina grandes; pedir originais ao hotel.
- Nas capturas de página completa (`*-full.png`) a barra fixa mobile "Book your stay" aparece a meio da página: é artefacto da captura de página inteira; na viewport real fica no fundo (ver `*-fold.png`).

## Capturas (`docs/screenshots/v2/`, 93 ficheiros)
Para cada uma das 10 páginas × `desktop` (1440), `tablet` (820), `mobile` (390): `-fold.png`, `-full.png`, `-footer.png`. Extras: `menu-open-mobile.png`, `menu-open-tablet.png`, `gallery-lightbox-desktop.png`. As capturas v1 (placeholders) continuam em `docs/screenshots/` como histórico. Revi à vista: Home, The Hotel, Gallery, History, Location, Booking, Experiences, Dining, Rooms, menu mobile; as restantes foram só geradas e passaram nos testes de overflow.
