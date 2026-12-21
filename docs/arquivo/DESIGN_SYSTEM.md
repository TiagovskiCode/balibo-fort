# Design system — "Historic Boutique Retreat · Timor-Leste"

Princípio: calor, pedra, mata e história. Quieto, editorial, generoso em espaço. Nada de dashboard, gradientes néon ou cartões de template.

## Cor (tokens em `01-tokens.css`)
| Token | Hex | Uso |
|---|---|---|
| `--forest` Deep Forest Green | #1F3A2E | secções escuras, texto de marca |
| `--forest-deep` | #15281F | rodapé, overlays |
| `--ivory` Warm Ivory | #F6F0E4 | fundo base |
| `--sand` Natural Sand | #D9C7A3 | acentos sobre escuro, placeholders |
| `--stone` / `--stone-deep` | #8A8478 / #5F5B51 | bordas / texto secundário (AA) |
| `--bronze` Muted Bronze / `--bronze-deep` | #8A5E34 / #6F4A28 | botão principal / ligações |
| `--charcoal` Soft Charcoal | #2B2B28 | texto |
Contrastes AA validados em `scripts/test.mjs` (mín. 5.3:1 nos pares usados).

## Tipografia
Títulos: **Cormorant Garamond** (serif elegante, 400/500, itálico para ênfase). Corpo/UI: **Hanken Grotesk**. Escala fluida `--step--1 … --step-5` (13→94 px). Eyebrows em maiúsculas com tracking 0.18em.

## Espaço e grelha
Tokens `--space-3xs … --space-3xl`; secções com `--section-y` (64–128 px). Grelha editorial de 12 colunas (`.grid`, `.split`, `.split--reverse`, `.split--wide`) com imagem 7 col. + texto 4–5 col. e assimetria deliberada; contentor 1240 px.

## Componentes
Botões (`.btn`, `--outline`, `--light`), `.link-arrow`, cartões (`.card`, `.card--plain`), `.facts` (rótulo/valor), `.timeline`, `.pullquote`, `.notice`, `.cta-band`, `.hero` e `.page-hero` (cinematográficos, título ancorado em baixo), `.gallery-grid` + lightbox, `.ph` (placeholder identificado), `.pending` (marcador).

## Placeholders e marcadores
Imagens: SVG tonais abstratos (linhas de contorno, sol), sempre com etiqueta visível "Placeholder · [PENDING: …]" e alt "Image placeholder — …". Nunca fotos de terceiros nem imagens geradas. Texto por confirmar: `<span class="pending">`.

## Movimento
Durações 180/420/900 ms, `cubic-bezier(.22,.61,.36,1)`; reveal ao scroll, deriva lenta do hero, sublinhado de navegação. `prefers-reduced-motion` anula tudo (testado).

## Foco e estados
Anel 3 px bronze-claro (`--focus`) / sand em fundos escuros; alvos ≥ 44 px no mobile.
