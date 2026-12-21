# Conformidade com as Full Skills

Pasta: `C:\Users\tiago\Desktop\Full Skills`. Contém quatro conjuntos; foram lidas as instruções principais dos quatro e as referências indicadas abaixo.

| Skill | Regras principais | Como se aplica aqui | Estado |
|---|---|---|---|
| **taste-skill** | Texto simples, um contentor, fotografias reais sem legenda nem texto por cima, sem etiquetas sobre títulos, um estilo de botão, um ou dois momentos animados | Tipo "place" | Aplicada, com exceções |
| **impeccable** | Mundo visual próprio, cor assumida, fontes fora do habitual, um movimento com autoria, verificação por imagem | Modo "persuade", redesenho | Aplicada, com exceções |
| **interface-design** | Intenção, cor tirada do domínio, assinatura, profundidade coerente, estados completos | Escrita para aplicações, não para sites de marca | Aplicada só no que é geral |
| **skills-main (Emil Kowalski)** | Movimento com motivo, curvas fortes, menos de 300 ms na interface, só transform/opacity/clip-path, movimento reduzido, sem saltos de layout | Todo o movimento | Aplicada |

## Onde e como foi verificado

| Regra | Onde | Verificação |
|---|---|---|
| Sem etiquetas sobre títulos, sem cartões, sem ícones | todas as páginas | revisão das capturas |
| Sem texto sobre fotografias | entrada em duas faixas, `.half` | revisão das capturas |
| Texto sem tiques de modelo | `src/content/en/` | `copy-lint.mjs` da taste-skill: 0 falhas e 0 avisos nas 11 páginas |
| Primeira ação com verbo e objeto | botões | revisão |
| Nenhuma fotografia repetida na mesma página | todas | `npm test` |
| Cor do domínio e uma assinatura | tokens, `.floor` | [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| Fontes fora da lista por defeito | Ysabeau Office, Hanken Grotesk | leitura da lista da impeccable |
| Foco, seleção e barra de scroll com a cor da marca | `02-base.css` | teste de foco |
| Sem `transition: all`, sem `ease-in`, efeitos de rato só com rato | CSS | revisão do código |
| Movimento reduzido | `02-base.css` | `npm test` |
| Sem saltos de layout | proporções fixas, fontes de reserva ajustadas | CLS 0 no Lighthouse |
| Alvos de toque e contraste AA | botões, barra, ligações | `npm test`, axe-core |

## Revisão do movimento

| Antes | Depois | Porquê |
|---|---|---|
| Entrada de 900 ms em todas as secções | Removida | Repetia-se e atrasava a leitura |
| Cartões que sobem com sombra | Removidos | Decoração sem função |
| Menu com transição simétrica | 340 ms a abrir, 260 a fechar | Fechar deve ser mais rápido |
| Sem momento próprio | Chão assente com o scroll | Um gesto que só faz sentido neste hotel |

## Conflitos e exceções

| Conflito | Decisão |
|---|---|
| A taste-skill sorteia layout, fontes e efeitos de um kit; a impeccable pede um mundo próprio e o briefing recusa modelos | Mundo próprio. O sorteio e o `gate.mjs`, que o avalia, não foram usados |
| A taste-skill pede secções com altura exata de um ecrã | Não seguido: o conteúdo decide a altura |
| A interface-design exclui sites de marca | Aplicados só os princípios gerais |
| A impeccable pede entrevista ao cliente | O briefing já respondia e pedia para não interromper |
| A impeccable pede um revisor em agente separado | Não foi pedido; a revisão final foi feita aqui, por capturas |
| O `concept-seed` da impeccable propõe metáforas (máquina de ritmos, plâncton) | Corrido e recusado: não serviam a verdade do sítio |
| `detect` da impeccable assinala "cramped padding" | Falso positivo: não lê espaçamento em `clamp()`; confirmado nas capturas. Foi o único tipo de aviso |
