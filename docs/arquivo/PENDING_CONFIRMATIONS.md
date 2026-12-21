# Confirmações pendentes (para o Manager)

Nenhum marcador `[PENDING]` aparece no site (testado: `dist/` sem a palavra). Tudo o que falta confirmar está aqui.

| # | Item | Onde | Responsável |
|---|---|---|---|
| 1 | **Reservas:** o motor oficial responde HTTP 200 mas o `<title>` é vazio (só BOM) e, em Edge/Firefox headless, o corpo não mostra texto. Confirmar à mão que carrega e que o fluxo de reserva funciona | `site.config.mjs` → `bookingUrl` | Manager / hotel |
| 2 | Domínio de produção (canonical/OG/sitemap usam hoje `https://baliboforthotel.com`) | `site.url` | Manager |
| 3 | **Licença das fotografias**: oficiais do hotel, licença por confirmar; pedir originais de maior resolução; consentimento para a foto de estudantes (Gallery) | `docs/ASSET_SOURCES.md` | Hotel |
| 4 | "Eight well-appointed rooms": fonte única (site oficial) | Home, Hotel, Rooms, Booking | Hotel |
| 5 | Idade do forte (400 / 350–370 / séc. XVIII): site diz "centuries-old" | todo o site | Lead Researcher |
| 6 | "Restored with care" (título da History): detalhes e datas do restauro por confirmar; o texto não afirma datas | History | Hotel |
| 7 | "Menu available on request" (texto da estratégia): confirmar que o hotel envia a ementa a pedido | Dining | Hotel |
| 8 | Check-in/out, tipos de quarto, camas, crianças, pagamento, cancelamento, acessibilidade: o site diz "Please contact reservations" | Rooms & Stay, Booking | Hotel |
| 9 | Guias/horários para Trail Walk, Natural Cave: o site remete para a reserva | Experiences | Hotel |
| 10 | Entidade legal, política de privacidade e termos (rodapé mostra só "© 2026 … All rights reserved", igual ao site oficial) | footer | Manager |
| 11 | Mapa: usa o mapa ilustrado oficial + ligação ao Google Maps por nome; coordenadas oficiais por confirmar | Location | Hotel |
| 12 | Idiomas futuros PT/TET | `site.languages` | Manager |
| 13 | Confirmar que a Balibó House Trust aprova ser referida e a frase da secção "A place of remembrance" (História) | History | Hotel / Trust |
