# Sistema de design: o portão

A ideia vem do sítio. O portão do forte é um bloco de pedra com três merlões, um mastro com a bandeira e um vão por onde se vê a casa. O site usa essa forma como uma visita: chega-se ao portão, entra-se, e lá dentro há quartos, mesa, relva e vista.

## Cores (`01-tokens.css`)

| Token | Valor | De onde vem | Uso |
|---|---|---|---|
| `--basalt` | `#191b18` | muralha à sombra | cabeçalho, rodapé, secções do forte |
| `--moss` | `#39412e` | musgo da muralha | eventos, comunidade |
| `--timber` | `#2b1912` | madeira do bar | só o restaurante |
| `--lime` / `--lime-worn` | `#f4f2ec` / `#dfdbd0` | cal nova e gasta | fundo claro e pausas |
| `--tile` / `--tile-deep` | `#a8412a` / `#863020` | telha da casa | botão principal |
| `--glow` | `#ffc72c` | amarelo da bandeira | só foco e página atual |

## Letra

Libre Caslon Condensed nos títulos (até 8rem) e Hanken Grotesk no texto. As duas estão no próprio site.

## Motivos

| Motivo | Regra |
|---|---|
| **Portão** (`--gate`, `.ph--gate`) | Três merlões sobre uma fotografia. Uma ou duas por página, só em entradas, retratos do lugar e nos três caminhos da reserva |
| **Parapeito** (`.parapet`) | Merlões agrupados onde uma secção sobe sobre a fotografia anterior. Não se usa em todas as passagens |
| **Atravessar o portão** (`.portal`) | Só na página inicial: a fotografia abre com a forma do portão e cresce com o scroll até encher o ecrã |
| **Pano de parede** (`.slab`) | O texto ocupa um bloco sólido encostado à fotografia, como uma parede |
| **Datas** (`.wall`) | Cada data da cronologia é um merlão sobre a muralha |
| **Cabeçalho** | Quatro ligações, o logótipo num bloco com merlões exatamente ao centro, três ligações e a reserva |

Cantos sempre retos. Sem sombras, cartões, ícones, etiquetas sobre títulos ou legendas.

## Grelha e larguras

12 colunas a partir de 60rem, contentor de 104rem, menu completo a partir de 75rem. Panos encostados à borda usam `--edge` para alinhar com o contentor em ecrãs muito largos.

## Movimento

| Onde | Como |
|---|---|
| Abertura | cerca de 3 s, descrita abaixo |
| Portal | ligado ao scroll, em CSS; sem suporte ou com movimento reduzido fica uma composição parada |
| Interface | 160 a 380 ms, curva `cubic-bezier(.23,1,.32,1)`; botões cedem a 0.97 |

### Abertura

1. O portão real ao anoitecer (recorte das fotografias oficiais).
2. A bandeira sobe no mastro. É desenhada com a geometria e as cores oficiais (1:2) e ondula em `canvas`.
3. Duas camadas de nuvens, tiradas da própria fotografia de entrada, passam devagar.
4. A câmara entra pelo vão. O que se vê lá dentro é a fotografia de entrada da página, que cresce até ao tamanho final.

Passa só na página inicial, na primeira entrada da sessão. Qualquer tecla, clique, toque ou scroll termina-a. Não passa com movimento reduzido, sem JavaScript, nem quando se chega a uma secção. Se as imagens não chegarem num segundo, a página aparece sem ela. **Para a rever: acrescentar `?intro` ao endereço.**

Ficheiros: `src/assets/js/intro.js`, `scripts/intro-plates.mjs` (faz os recortes) e `src/assets/img/intro/`.

**O que foi retocado nos recortes:** céu retirado, luz escurecida, mastro redesenhado no mesmo lugar, bandeira caída da fotografia substituída pela animada, guarita à direita tapada com um pedaço da própria muralha e fita da inauguração neutralizada. É uma cena composta a partir de fotografias reais; não há imagem gerada por IA.

## Fotografia

`grade` em `src/images.mjs` aproxima luz e saturação de fotografias de origens diferentes, sem mudar o que mostram. Na fotografia do portão (`IMG_1683-gate.jpg`) a fita cor-de-rosa da inauguração foi escurecida.
