# Skills utilizadas (ronda 2)

Pasta encontrada: `C:\Users\tiago\Desktop\Full Skills` (só lida, não alterada). Conteúdo inventariado:

| Pacote | Conteúdo | Lido? |
|---|---|---|
| `taste-skill-main` | `design-taste-frontend` (anti-slop, sites de hotelaria/empresa) | Sim: regras da casa, cabeçalho e critérios |
| `skills-main` | 21 skills de animação/UI (Emil Kowalski): `fix-layout-shift`, `animation-performance`, `emil-design-eng`, `break-ui`… + `ui-cheatsheet.md`, `performance-cheatsheet.md` | Sim: cheatsheets e `fix-layout-shift` |
| `impeccable-main` | Skill `impeccable` (design/crítica/polimento), com `DESIGN.md`, `PRODUCT.md` | Inventariado; só critérios gerais (não corri a CLI) |
| `interface-design-main` | Referências de design de interface (`reference/`, README) | Inventariado |

Nota de honestidade: não executei os *gates*/CLIs dessas skills (por exemplo `gate.mjs` da taste-skill). Apliquei os princípios à mão e verifiquei com as minhas capturas e testes.

| Skill / referência | Papel | Onde foi aplicada |
|---|---|---|
| `taste-skill` → `design-taste-frontend` | Frontend / direção de arte | Fotografia real em todas as secções; **sem legendas sob imagens** (crédito numa só linha de rodapé); arestas esquerda/direita iguais; hero com entrada única; micro-interações discretas (cartão sobe 2–3 px, foto amplia 1,03, botões com *press*); texto simples sem superlativos. Ficheiros: `src/assets/css/04–05`, `src/content/en/*.html` |
| `skills-main/fix-layout-shift` + `performance-cheatsheet` | Performance / CLS | `width`/`height` em todas as `<img>`, `aspect-ratio` nas molduras, fontes self-hosted com `font-display: swap` e *preload*, animar só `transform`/`opacity`, sem `transition: all`. Resultado: CLS 0 em todas as páginas (Lighthouse). Ficheiros: `scripts/build.mjs`, `00-fonts.css` |
| `skills-main/ui-cheatsheet` | UI | `:active` com `scale(.98)`, `text-wrap: balance/pretty`, tracking apertado em títulos, linhas curtas (`max-width` em `ch`/rem) |
| Skills da plataforma `design:accessibility-review` e `design:ux-copy` (listadas nas minhas skills disponíveis, não na pasta) | A11y / copy | Contraste AA, foco, alvos ≥ 44 px, `aria-label` em ligações com logótipo, "(opens in a new tab)" para leitores de ecrã, copy de botões ("Book your stay", "Email reservations"). Revisão manual, **não** testada com leitor de ecrã |
| `web-performance-audit` (skill local) | SEO / performance | Lighthouse local (docs/lighthouse/), metadados por página, sitemap, canonical, OG com fotografia oficial |
| Hotelaria / fotografia | Sem skill dedicada na pasta | Critérios próprios: só fotografia oficial do hotel, alt descritivo factual, sem IA, sem fotos de outros hotéis |
