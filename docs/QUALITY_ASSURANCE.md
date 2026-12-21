# Controlo de qualidade

21-12-2026, Microsoft Edge instalado no computador, sobre `dist/`. Repetir com `npm test`.

| Teste | Resultado |
|---|---|
| Estáticos: ligações, metadados, títulos, textos alternativos, dados estruturados, contraste, peso da abertura | 1745/1745 |
| Ligações externas | sem falhas |
| 10 páginas em 11 tamanhos (320 a 1920 px, telemóvel deitado): consola, recursos, transbordo, alvos de toque | 110/110 |
| Menu, galeria, antes e depois, 404, teclado, foco, sem JavaScript, movimento reduzido | 29/29 |
| Abertura: uma vez por sessão, termina com tecla, clique e scroll, telemóvel, movimento reduzido, sem JavaScript, script em falta, imagem lenta, `?intro` | 21/21 |
| Percursos até reserva, mesa, evento e contacto, em telemóvel e computador | 14/14 |
| axe-core, WCAG 2.2 AA | 20/20 |
| `copy-lint` da taste-skill | 0 falhas, 0 avisos |
| `npm audit` | 0 vulnerabilidades |
| Caminho do Live Server (`/dist/index.html`) | 8 páginas do menu, 0 erros |

**Abertura:** 3,3 a 3,6 s do arranque até ser retirada da página, CLS 0, mediana de 16,7 ms por fotograma, também com o processador simulado 4× mais lento. Na primeiríssima página depois de abrir o navegador sem interface houve uma pausa de cerca de 0,4 s; não se repetiu com o navegador já aberto. Se ocorrer num telemóvel real, será no início, ainda com o ecrã escuro.

## Lighthouse

| Página | Modo | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | Peso |
|---|---|---|---|---|---|---|---|---|
| Inicial (com abertura) | telemóvel | 90 | 100 | 100 | 100 | 3,4 s | 0 | 642 KB |
| Restaurante | telemóvel | 100 | 100 | 100 | 100 | 0,9 s | 0 | 560 KB |
| O forte | telemóvel | 99 | 100 | 100 | 100 | 2,0 s | 0 | 258 KB |
| Reservas | telemóvel | 100 | 100 | 100 | 100 | 1,4 s | 0 | 225 KB |
| Inicial (com abertura) | computador | 100 | 100 | 100 | 100 | 0,4 s | 0 | 644 KB |

A versão anterior da página inicial tinha 99 e 2,0 s no telemóvel: a diferença é o custo da abertura na primeira visita.

## Não testado

Safari, Firefox, telemóveis reais, leitores de ecrã, o motor de reservas até ao pagamento e o envio real de emails.

Capturas: [`screenshots/`](screenshots/). As imagens `abertura-*` mostram a abertura em oito instantes.
