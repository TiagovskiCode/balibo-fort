# Relatório de auditoria independente — Balibó Fort Hotel

Auditor: Independent Auditor, ELEVATE · Sessão: `session_01G8SsYhrYoRJQ9zK5tohfMv` · Data: 16-12-2026
Auditados: ronda 1 `session_01G8SsYiCEio61nj1jjsBPoT`, ronda 2 `session_01G8SsYhkc7UDQPYoQjZaJpA`.
Modo: só leitura. Única escrita: este ficheiro. (`npm test` regenera `dist/`, que está no .gitignore.)

## Veredicto: PRONTO COM RESERVAS

O site é sólido tecnicamente e o copy é contido e, na sua maior parte, sustentado pelas fontes oficiais. Não há problema crítico. Há 3 problemas altos, todos de conteúdo/imagem, que devem ser resolvidos ou aceites por escrito pelo Manager antes de publicar. Não há ainda commit nem deploy, o que está correto.

## Problemas por gravidade

### Crítico
Nenhum.

### Alto
**A1. Fotografia de estudantes (menores) na Gallery, sem consentimento confirmado.**
- Página: `/gallery/` (item 23 de 24; também no lightbox).
- Prova: `src/images.mjs:26`, chave `community`, alt "Students in school uniform standing with two women…", legenda "Community session in Balibó". A própria `PENDING_CONFIRMATIONS` #3 admite que o consentimento não está confirmado.
- Correção: retirar a foto até o hotel/Balibó House Trust confirmar por escrito o consentimento e o direito de uso. Se ficar, manter a legenda neutra.

**A2. Licença de todas as 27 fotografias por confirmar.**
- Prova: `ASSET_SOURCES.md` ("oficial do hotel, licença por confirmar"). São imagens descarregadas do WordPress do hotel. Não são de terceiros nem IA, mas não há autorização escrita para as reutilizar neste site.
- Correção: autorização escrita do hotel, mais os originais em maior resolução. Registar a autorização em `ASSET_SOURCES.md`.

**A3. Heroes de 4 páginas ampliados 1,57× com fotos de 960 px, e foto da History que não mostra o forte.**
- Páginas: `/the-hotel/` (resort6), `/experiences/` (resort3), `/history/` (resort4), `/location-and-contact/` (resort1).
- Prova: medido no browser a 1440 px, as imagens de 960 px renderizam a ~1512 px de largura CSS. A 2× (retina) é ~3,1×. A `QA_REPORT` só corrige os heroes de Booking e Gallery. Na captura, o hero da History é suave/desfocado.
- Prova de desajuste: o hero da History (resort4) mostra um edifício moderno do hotel, não o forte. Sobre o título "The story of Balibó Fort" a imagem induz em erro.
- Correção: usar fotos ≥ 1600 px (lawn, room8, bar, dining, plate) ou pedir originais. Na History, usar a foto do canhão/forte se houver versão em maior resolução. Em alternativa, hero sem foto para estas páginas.

### Médio
**M1. Frases sem fonte oficial.**
- "Restored with care" (`/history/`, h2 e secção). Nenhuma fonte fala de restauro. O texto "The fort grounds are now a place to stay" também é interpretação. Sugestão: "The fort today".
- "Menu available on request" (`/dining/`, h2). O hotel nunca diz que envia a ementa; "dietary requirements" também não está nas fontes. Sugestão: "Ask about the menu" ou retirar o compromisso.
- "A social enterprise" (Home, The Hotel, Booking). A fonte retornada diz só "partnership for hospitality employment and training". Confirmar a expressão com o Trust.
- "Balibó Five, five journalists based in Australia" (`/history/`): o número e o ano 1975 são factos públicos, mas não os confirmei nas páginas oficiais retornadas (só "Balibó Five"). Confirmar a redação com o Trust.
- "after a walk through the village" (`/dining/`) e "Remembering the fallen… is an important part of nationhood" (`/experiences/`): verificar origem.
- Correção: reescrever ou obter confirmação do hotel e registá-la em `PENDING_CONFIRMATIONS.md`.

**M2. Foto "feast" (igreja e estátua) na Gallery.**
- A fonte oficial associa este ficheiro (Feast1.jpg) à festa Corpo de Cristo, cuja procissão descrita é em Díli. Aparece numa galeria sobre Balibó sem localização. A legenda "A church and statue" é segura, mas o contexto pode enganar.
- Correção: confirmar o local com o hotel ou retirar.

**M3. Fotos pequenas ampliadas noutros sítios.** A 1440 px, `swim4`, `trust`, `aerial` (550 px), `museum` (638 px) ficam a 653 px de largura, ou seja 1,0–1,2×, e a 820 px a ~758 px. É aceitável a 1×, mas pixela em retina; a `aerial` (550 px) é a pior. As miniaturas da galeria (480 px) renderizam a 564 px em desktop (1,17×).
- Correção: originais maiores; entretanto, limitar a largura máxima das molduras.

**M4. Reservas não validadas.** O motor devolve HTTP 200 mas `<title>` vazio e corpo sem texto em browser headless. Não consegui confirmar o fluxo. A ligação em si está correta (nova aba, `rel="noopener"`). Confirmar à mão antes de publicar (já é pendente #1).

**M5. Domínio de produção.** Canonical, OG e sitemap apontam para `https://baliboforthotel.com`, o domínio do site atual do hotel. Se o novo site for publicado noutro domínio, todos ficam errados. Decisão do Manager (pendente #2).

### Baixo
- **B1.** Documentação inconsistente: `PROJECT_STATUS` fala em `og-default.png`; o ficheiro real é `og-default.jpg` (1200×630, correto). `SKILLS_USED` declara skills e ficheiros (`Full Skills`, gates não executados) que não consegui auditar. Não há problema funcional.
- **B2.** Mobile, Home e The Hotel: o bloco de valores "Integrity · Excellence · Creativity" quebra de linha deixando o separador "·" no início da segunda linha (captura 390 px).
- **B3.** `PROJECT_STATUS` afirma "975 verificações estáticas" na linha 1 e 1548 na 5; é só histórico, mas confunde.
- **B4.** A ronda 2 admite ter revisto só 9 de 10 conjuntos de capturas à vista; o conjunto de 404 e partes de Experiences/Dining não foram vistos por ela. Eu vi-os (ver abaixo) e não encontrei defeito.
- **B5.** Rodapé sem política de privacidade/termos/entidade legal (pendente #10). Igual ao site oficial; baixo.
- **B6.** Home da fonte oficial lista 400 anos e século XVI; o site usa "centuries-old". Correto e prudente. Sem idade exata, como pedido.
- **B7.** Lighthouse mobile Performance 77–98 (The Hotel 77, TBT 1,0 s sob CPU ×4). Aceitável; mencionado pela própria QA.

## O que verifiquei de facto
1. **Build e testes** corridos por mim: `npm test` OK; **1548/1548** estáticos, **56/56** Edge, **56/56** Firefox (corrido à parte com `BROWSER=firefox`), **4/4** links externos 200. Lighthouse: não repeti; li `docs/lighthouse/SUMMARY.md` e as pontuações (A11y/BP/SEO 100, CLS 0) são coerentes com o que a QA descreve.
2. **Visual:** servi `dist/` localmente e capturei as 10 páginas em 1440, 820 e 390 em Edge. Analisei contact sheets de Home (desktop e mobile), History, Gallery e Location (desktop), e as capturas v2 do menu móvel e do lightbox. Sem overflow horizontal em nenhuma página/viewport (medido); sem texto cortado nem imagens deformadas (`object-fit`, medido). Fixed book bar mobile e menu OK. Layout, tipografia e espaçamentos consistentes. Nota: nas minhas capturas de página inteira as imagens lazy apareceram em branco no mobile (artefacto da minha captura, não do site; confirmei carregamento a eager nas medições).
3. **Factos:** comparei com baliboforthotel.com (home, /resort/, /things-to-do/) e balibohouse.com por leitura de um agente de fetch (resumo parafraseado, não texto integral). Confirmados: telefone, email, 8 quartos, 2h30 de Díli, comodidades, restaurante, piscina, Museu, trilho de 75 min, gruta a ~20 min, Marobo (Ermera/Bobonaro), voos Díli–Maliana, valores. Sem preços, tipologias, horários, prémios, avaliações ou idade exata do forte no site. Balibó Five só em History, sem CTA (só uma menção da Trust, sem botão). Confirmei nos HTML que "Restored with care" e "Menu available on request" estão no site sem fonte.
4. **Imagens:** os 27 ficheiros estão em `ASSET_SOURCES.md` e são todos do domínio do hotel; sem IA nem terceiros, tanto quanto consegui ver nos registos. Verifiquei dimensões reais contra uso (A3, M3).
5. **Funcional:** links externos (`target=_blank`, `rel=noopener`), Book your stay → `book-directonline.com/properties/baliboforthoteldirect2` em nova aba, `tel:+67077774845`, `mailto:reservation@…`; 404 devolve HTTP 404 com a página própria; sitemap (9 URLs, sem 404) e robots corretos; OG (título, descrição, imagem 1200×630), canonical e favicon/apple-touch presentes em todas as páginas; consola sem erros nas 9 páginas (só o 404 esperado na rota inexistente). Teclado: menu móvel, lightbox, skip-link e foco passam nos testes de browser que corri.
6. **A11y/SEO:** um só h1 por página; `<title>` e `description` únicos e com formato consistente; sem `<img>` sem `alt`; `lang="en"`; 404 com `noindex`; `prefers-reduced-motion` presente em dois ficheiros CSS e testado.
7. **Higiene:** `.gitignore` cobre `node_modules/`, `dist/`, `.browsers/`, `install.cmd`, `.claude/`; sem ocorrências de chaves/segredos (apenas "token" em CSS de design tokens e teste). `git status`: tudo não rastreado e **sem commits** (branch `main` sem commits). `install.cmd` existe mas está ignorado.

## O que não verifiquei
- Fluxo de reserva no motor externo (não renderiza em headless) — ver M4.
- Leitor de ecrã, Safari/WebKit e dispositivos físicos.
- Hover/focus visual em todos os componentes: só os testes automáticos de foco e o botão focado no lightbox (anel visível). Contraste: confiei nos 8 pares testados e em Lighthouse A11y 100; não recalculei todos.
- Não repeti o Lighthouse nem medi performance real.
- Contact sheets de The Hotel, Rooms, Dining, Experiences, Booking, 404 e tablet foram geradas mas só olhei algumas; as medições automáticas (overflow, consola, alts) cobrem todas.
- Factos do balibohouse.com limitados à página inicial; a página "History of the Fort" do Trust não foi lida, e a frase sobre os Balibó Five não foi confirmada textualmente.
- O resumo das páginas oficiais veio parafraseado; citações literais não foram comparadas palavra a palavra.
- Autoria/licença das fotos: só pelo registo documental; não verifiquei metadados EXIF nem fiz pesquisa inversa de imagens.
