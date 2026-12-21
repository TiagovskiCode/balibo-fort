# Decisões

| ID | Decisão | Razão | Reversível? |
|---|---|---|---|
| D-01 | HTML/CSS/JS puros | Forma de trabalhar do Tiago; site de conteúdo | — |
| D-02 | Build Node sem dependências (partials, sitemap) | Evita duplicação em 10×N páginas; sem lock-in | Sim |
| D-03 | `dist/` gerado, ignorado no git | Fonte única em `src/` | Sim |
| D-04 | ~~Google Fonts~~ → substituído por D-17 (self-hosting) | — | — |
| D-05 | Browser de teste = Edge já instalado via `playwright-core` | Sem descarregar browsers nem instalar globalmente | Sim |
| D-06 | ~~Sem otimização de imagem~~ → substituído por D-18 | — | — |
| D-07 | ~~bookingUrl interno~~ → substituído por D-15 | — | — |
| D-08 | ~~Domínio .invalid~~ → substituído por D-16 | — | — |
| D-09 | Sem JSON-LD, sem mapa embebido, sem formulários | Exigem dados/consentimento por confirmar | Sim |
| D-10 | Sem seletor de idioma; estrutura `/pt/` `/tet/` preparada no build | Pedido do Tiago | — |
| D-11 | Lightbox em `<dialog>` nativo | Modal, inert e Esc nativos, menos JS | Sim |
| D-12 | Slogan "Historic Boutique Retreat · Timor-Leste" usado como etiqueta provisória | Vem do briefing; marcado para aprovação | Sim |
| D-13 | Texto de marcadores e notas internas em português; UI do site em inglês | Equipa lê PT; site é EN | — |
| D-14 | `install.cmd` no `.gitignore`, intocado | Instrução do Manager | — |
| D-15 | `bookingUrl` = motor oficial `book-directonline.com/properties/baliboforthoteldirect2`; botões em nova aba com `rel="noopener"` e texto "(opens in a new tab)" só para leitores de ecrã | Instrução do Manager; sem formulários nem motor próprio | Sim (1 valor) |
| D-16 | `site.url` = `https://baliboforthotel.com` (substitui `.pending.invalid`) | O hotel já tem esse domínio; canonical correto. Confirmar domínio de produção | Sim (1 valor) |
| D-17 | Fontes self-hosted (WOFF2 variável, latin) | Privacidade, desempenho, sem pedidos a terceiros (resolve D-04) | Sim |
| D-18 | `sharp` como devDependency local; pipeline AVIF/WebP/JPEG em `scripts/images.mjs`, com cache `.cache/img` | Resolve D-06; originais ficam em `src/assets/img/official/` e **não** vão para `dist/` | Sim |
| D-19 | Sem placeholders: removidos os SVG e o macro `ph` | Há fotografias oficiais para tudo | Sim |
| D-20 | Cabeçalho sempre verde-floresta (transparente sobre o hero até ao scroll) | O logótipo oficial é branco | Sim |
| D-21 | Barra fixa "Book your stay" em mobile (<80rem); menu em hambúrguer abaixo de 80rem (8 ligações + botão não cabem antes) | Estratégia: botão sempre visível | Sim |
| D-22 | Página Booking mantém-se (caminho principal, contactos, "Good to know") mas **sem** faixa final de CTA (redundante); a 404 também sem faixa | Evitar duplicação | Sim |
| D-23 | Sem legendas sob as fotografias; legenda só no visualizador; crédito numa linha de rodapé | Critério da taste-skill | Sim |
| D-24 | Sem nomes de companhias aéreas, sem placa/horários, sem "Alimento", sem avaliações | Instrução do Manager / volatilidade | Sim |
| D-25 | Mapa = ilustração oficial `MapEvents.jpg` + ligação ao Google Maps por nome | Sem iframe de terceiros (privacidade/peso) | Sim |
| D-26 | Lighthouse instalado com `npm install --no-save` (não consta do `package.json`); Firefox em `.browsers/` (ignorado no git) | Sem instalações globais | Sim |
