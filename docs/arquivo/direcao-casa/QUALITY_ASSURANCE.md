# Controlo de qualidade

Resultados de 21-12-2026, em Microsoft Edge, neste computador. Para repetir: `npm test` (cerca de 30 segundos).

## Testes automáticos

| Parte | Resultado | O que verifica |
|---|---|---|
| Estático | 1810 / 1810 | Metadados, um `h1`, títulos sem saltos, ids, textos alternativos, ligações internas, caminhos relativos, sitemap, dados estruturados, fotografias repetidas, contraste das cores |
| Larguras | 121 / 121 | 11 páginas × 11 tamanhos: 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920 e telemóvel deitado (844×390). Erros de consola, recursos em falta, scroll horizontal, texto cortado, alvos de toque |
| Interação | 29 / 29 | Menu, visualizador, antes e depois, 404, foco visível, sem JavaScript, movimento reduzido |
| Percursos | 9 / 9 | Hotel, restaurante, património e geral, a 390 e 1440 px, seguindo ligações reais |
| Acessibilidade | 22 / 22 | axe-core, WCAG 2.0 a 2.2 A e AA, 11 páginas a 390 e 1440 px |
| Ligações externas | sem erros | Motor de reservas, Facebook, Instagram, mapa, Balibó House Trust |
| `npm audit` | 0 vulnerabilidades | Dependências |

O caminho do Live Server (`/dist/index.html` com o servidor na raiz do projeto) foi verificado à parte: as oito páginas do menu abrem com estilo e sem erros.

## Desempenho

Lighthouse, mesma máquina e mesmo dia, uma página de cada vez. Telemóvel simulado com rede lenta.

| Página | Versão | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | Bloqueio | Peso |
|---|---|---|---|---|---|---|---|---|---|
| Início | antes | 100 | 100 | 100 | 100 | 1,1 s | 0 | 20 ms | 401 KB |
| Início | **depois** | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 370 KB |
| Restaurante | antes | 100 | 100 | 100 | 100 | 1,7 s | 0 | 20 ms | 246 KB |
| Restaurante | **depois** | 100 | 100 | 100 | 100 | 1,9 s | 0 | 0 ms | 377 KB |
| O hotel | antes | 100 | 100 | 100 | 100 | 1,1 s | 0 | 10 ms | 271 KB |
| O hotel | **depois** | 100 | 100 | 100 | 100 | 1,9 s | 0 | 0 ms | 400 KB |
| O forte | antes | 100 | 100 | 100 | 100 | 0,9 s | 0 | 10 ms | 267 KB |
| O forte | **depois** | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 362 KB |
| Galeria | antes | 100 | 100 | 100 | 100 | 1,8 s | 0 | 30 ms | 628 KB |
| Galeria | **depois** | 100 | 100 | 100 | 100 | 1,8 s | 0 | 0 ms | 747 KB |

Restantes páginas novas: 99 a 100 em desempenho, 100 em boas práticas e SEO, 100 em acessibilidade exceto Book. Início em computador: 100 nas quatro, LCP 0,6 s.

**Leitura honesta:** o site anterior já era rápido. O novo deixou de ter tempo de bloqueio, mas a imagem principal demora mais até 1,1 s a aparecer numa rede lenta, porque agora são fotografias grandes e nítidas. Continua dentro do limite recomendado de 2,5 s.

**Book, acessibilidade 96:** o Lighthouse assinala uma ligação parcialmente tapada pela barra fixa na posição inicial da página. Ao deslizar fica livre, e o axe-core não encontra falhas.

## Revisão crítica

Defeitos encontrados nas capturas e corrigidos:

| Defeito | Correção |
|---|---|
| Página dos passeios vazia, com fotografias pequenas ampliadas | Abertura larga e três passeios lado a lado, nítidos |
| Botão "Book a room" repetido logo acima da barra do telemóvel | Escondido quando há barra |
| Telemóvel deitado sem ação na entrada | Ações repostas nessa altura |
| Menu móvel só oferecia o quarto | "Reserve a table" acrescentado |
| Títulos depois das fotografias no telemóvel | Ordem trocada |
| Barra do telemóvel fora de qualquer região para leitores de ecrã | Passou a `<nav>` com nome |
| Fotografia de dança sem local confirmado | Retirada |

Capturas finais: [`screenshots/`](screenshots/).

## Não verificado

- O processo de reserva no motor externo.
- Telemóveis e leitores de ecrã físicos.
- Safari e Firefox nesta versão.
- Receção dos emails no hotel.
- Fotografias de 1500 e 1600 px (quartos e vista aérea) ficam ligeiramente ampliadas em ecrãs de 1920 px ou mais.
