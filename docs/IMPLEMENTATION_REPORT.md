# Relatório de implementação

Reconstrução de 21-12-2026. Nada foi publicado, enviado para repositórios remotos ou alterado em contas externas. Não há commits.

## Páginas

| Página | Ficheiro em `src/content/en/` | O que a distingue |
|---|---|---|
| Home | `home` | Abertura, entrada a todo o ecrã, passagem pelo portão com o scroll |
| Rooms | `rooms-and-stay` | Quarto ao anoitecer a toda a largura, camas, muralha, piscina |
| Restaurant | `dining` | Madeira escura e luz do fim de tarde, pratos, reserva de mesa |
| The Fort | `history` | Vista aérea com nomes, seis datas em merlões, antes e depois, museu, 1975 |
| Around Balibó | `experiences` | Trilho, gruta, termas, aldeia, mapa |
| Events | `events` | As duas lotações em letra grande, pedido por email |
| Gallery | `gallery` | 38 fotografias em composições variadas, visualizador |
| Book a room | `booking` | Três caminhos: quarto (motor oficial), mesa, evento |
| Getting here | `location-and-contact` | No rodapé e a partir de Around Balibó |
| 404 | `404` | |

A página "The hotel" deixou de existir: a piscina passou para Rooms e a parceria com o Trust para The Fort. "Book a room" leva à página de reservas, e daí ao motor oficial.

## Recuperar versões anteriores

| Cópia | Conteúdo |
|---|---|
| `.cache/baseline-2026-12-21/` | site original |
| `.cache/baseline-2026-12-21b/` | versão imediatamente anterior a esta |
| `.cache/tirados/` | ficheiros retirados nesta reconstrução |

A pasta `.cache` não entra no git. Não a apagar enquanto estas cópias interessarem.

## Por confirmar com o hotel

| Assunto | Situação no site |
|---|---|
| Licença das fotografias (hotel e Balibó House Trust) | usadas; falta confirmação escrita |
| Pessoas em fotografias: funcionária no bar, pessoa junto à fogueira, visitantes ao portão, cerimónia de 1975 | usadas; falta consentimento |
| Nome do restaurante ("Alimento" aparece só em nomes de ficheiros) | sem nome |
| Menu e horário | "Ask for the current menu and opening hours" |
| Idade do forte: as fontes divergem | "centuries old", com a dúvida assumida |
| Lotações de 60 e 250, publicadas pelo Trust | usadas |
| Horas de entrada, cancelamento, crianças, camas extra, acesso sem degraus | remete para as reservas |
| Texto sobre 16 de outubro de 1975 | convém ser aprovado pelo Trust |
| Motor de reservas: disponibilidade, preço e confirmação | só foi confirmado que a página responde |
| Domínio final, entidade legal e política de privacidade | por definir; `site.url` está em `src/site.config.mjs` |
