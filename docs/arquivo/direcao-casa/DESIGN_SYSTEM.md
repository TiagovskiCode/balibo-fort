# Sistema de design

## Ideia

**O site está construído como a casa do forte.** Telhado vermelho em cima (cabeçalho), parede caiada no meio (conteúdo e fotografias), soco cor de sangue de boi em baixo (título de entrada e rodapé). O chão de mosaico do restaurante marca a passagem para a zona da mesa.

- **Tese:** mostrar o sítio e dizer os factos. Nenhum texto por cima das fotografias.
- **Primeiro ecrã:** o canhão e a Fort House em luz de fim de tarde; por baixo, no soco, "A hotel inside Balibó Fort", o que há, a que distância fica e a ação principal.
- **História da página inicial:** o sítio → os quartos → a mesa → a piscina → o forte → os passeios → como chegar.
- **Assinatura:** o chão axadrezado. Só aparece na passagem para o restaurante.
- **Rejeitado:** serifas de "luxo", creme e dourado, verde-floresta, cartões, ícones, etiquetas sobre títulos, vidro fosco, gradientes.

## Cor

Definida em [`01-tokens.css`](../src/assets/css/01-tokens.css).

| Token | Valor | De onde vem | Uso |
|---|---|---|---|
| `--lime` | `#f5f6f3` | parede caiada | fundo |
| `--lime-shade` | `#e5e9e4` | parede à sombra | secções práticas |
| `--oxblood` | `#6a1b20` | soco, telhado, mosaico | cabeçalho, restaurante, botões, rodapé |
| `--oxblood-deep` | `#4c1115` | mosaico gasto | estado "por cima", visualizador |
| `--sea` | `#0e3243` | mar no horizonte | história, museu, comunidade |
| `--eaves` | `#f0bd3c` | beiral amarelo | só foco e página atual |
| `--ink` / `--stone` | `#1c2326` / `#525b5b` | — | texto / texto secundário |
| `--blush` / `--mist` | `#ecd3cf` / `#c3d3d8` | — | texto secundário sobre oxblood / sea |

Todos os pares usados cumprem AA; o teste lê os valores do CSS gerado.

## Tipografia

- **Ysabeau Office** (títulos, destaques e listas): humanista, com esqueleto de letra clássica e sem serifa. Pesos 300 e 400.
- **Hanken Grotesk** (texto e botões): pesos 400 e 500.

As duas têm licença SIL OFL e estão alojadas no próprio site (73 KB no total). Escala fluida: corpo 17–19 px, destaque 20–26, h3 24–32, h2 34–60, h1 42–80, facto 48–120.

## Espaço e grelha

Um só contentor (`.wrap`, 96rem) e 12 colunas a partir de 60rem. Classes de coluna: `c1-7` começa na 1 e ocupa 7. Ritmo vertical `--band` (72–144 px). Espaçamento em múltiplos de 4 px.

## Componentes

| Componente | Regra |
|---|---|
| Botão `.btn` | Um estilo, cantos direitos. Oxblood sobre claro, caiado sobre escuro. Altura mínima 52 px |
| Ligação `.link` | Ação secundária; sublinhado que engrossa |
| Fotografia `.ph` | Proporção fixa, cantos direitos, sem legenda |
| `.half` | Fotografia de um lado, cor do outro, até à margem do ecrã |
| `.bleed` | Fotografia a toda a largura |
| `.floor` | Chão axadrezado |
| `.facts` | Pares nome/valor com linha fina |
| `.trio` | Três passeios lado a lado, sem caixa |
| `.fact` | Um facto em corpo muito grande |
| `.compare` | Antes e depois, com teclado, rato e toque |
| `.bar` | Barra fixa abaixo de 75rem: "Book a room" e "Reserve a table" com o mesmo peso |

Não há cartões, sombras, gradientes decorativos nem ícones.

## Movimento

| Momento | O quê | Duração |
|---|---|---|
| Entrada da página inicial | A fotografia assenta, o soco sobe | 1,4 s e 0,8 s, uma vez |
| Chão do restaurante | Os mosaicos são assentes com o scroll | ligado ao scroll, sem JavaScript |
| Antes e depois | O visitante controla | — |
| Menu móvel | Desce do telhado | 340 ms a abrir, 260 ms a fechar |
| Botões e fotografias | Pressão a 0,97; aproximação a 1,025 | 160 e 700 ms |

Curva principal `cubic-bezier(.23, 1, .32, 1)`. Com movimento reduzido não há animação.

## Texto

Inglês britânico, frases simples, verbo concreto nos botões ("Reserve a table", "Look at the rooms"). Sem superlativos sobre o próprio hotel. 1975 é tratado com nomes, data e facto, sem linguagem comercial.
