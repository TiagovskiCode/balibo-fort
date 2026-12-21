# Conformidade com as Full Skills

Pasta: `C:\Users\tiago\Desktop\Full Skills`. Quatro conjuntos, lidos de novo para esta reconstrução.

| Skill | O que foi seguido | Onde se vê |
|---|---|---|
| **taste-skill** | Texto simples, fotografias reais sem legenda, sem etiquetas sobre títulos, um estilo de botão, poucos momentos animados | todas as páginas; `copy-lint.mjs`: 0 falhas, 0 avisos nas 10 páginas |
| **impeccable** | Mundo visual próprio, cor assumida, composição diferente por página, revisão por imagem em vários ecrãs | [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md), capturas |
| **interface-design** | Cor e forma tiradas do domínio, uma assinatura, estados completos | tokens, portão, foco |
| **skills-main (Emil Kowalski)** | Coreografia com uma ideia, só transform/opacity/clip-path na interface, curvas fortes, saída mais rápida do que a entrada, movimento reduzido | abertura, portal, menu |

## Conflitos e exceções

| Conflito | Decisão |
|---|---|
| A taste-skill evita texto sobre fotografia; o pedido exige uma entrada imersiva | Texto sobre a zona escurecida da fotografia, em três entradas e no fecho da página inicial |
| A taste-skill sorteia layout e letra; o pedido define o conceito | Sorteio e `gate.mjs`, que o avalia, não usados |
| skills-main pede menos de 300 ms; o pedido quer 3 s de abertura | O limite vale para a interface; a abertura é única por sessão e termina com qualquer gesto |
| interface-design exclui sites de marca | Aplicados só os princípios gerais |
| impeccable pede um revisor em agente separado | Não foi pedido; a revisão foi feita aqui, por capturas |
