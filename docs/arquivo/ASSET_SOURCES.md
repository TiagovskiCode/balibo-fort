# Fontes das imagens

Todas **oficiais do hotel**, descarregadas a 16-12-2026 de `https://baliboforthotel.com/wp-content/uploads/` para `src/assets/img/official/` (originais intocados). Estado de todas: **oficial do hotel, licença por confirmar com o hotel.** Sem IA, sem fotografias de outros hotéis, sem imagens de terceiros. Nenhum placeholder ficou no site.
Versões AVIF/WebP/JPEG responsivas geradas em `dist/assets/img/o/` por `scripts/images.mjs` (sharp local).

| Chave | Ficheiro | URL (após `…/wp-content/uploads/`) | Dimensão | Usada em |
|---|---|---|---|---|
| lawn | 24-Lawn-scaled.jpg | 2024/06/24-Lawn-scaled.jpg | 2560×1707 | Home (hero), Booking (hero), Gallery, OG |
| room8 | 8-Room-scaled.jpg | 2024/09/8-Room-scaled.jpg | 2560×1707 | Rooms (hero e fotos), Home, Gallery |
| bar | 19-Alimento-scaled.jpg | 2024/06/19-Alimento-scaled.jpg | 2560×1707 | Gallery (hero), Dining, Gallery |
| dining | 20-Alimento-scaled.jpg | 2024/06/20-Alimento-scaled.jpg | 2560×1707 | Dining (hero), Home, Gallery |
| plate | DSC05317-scaled.jpg | 2024/09/DSC05317-scaled.jpg | 2560×1707 | Gallery |
| resort1 | resort1.jpg | 2023/01/resort1.jpg | 960×640 | Location (hero), Gallery |
| resort2 | resort2.jpg | 2023/01/resort2.jpg | 960×640 | Rooms, Home, Gallery |
| resort3 | resort3.jpg | 2023/01/resort3.jpg | 960×640 | Experiences (hero), Gallery |
| resort4 | resort4.jpg | 2023/01/resort4.jpg | 960×640 | History (hero), Home, Gallery |
| resort5 | resort5.jpg | 2023/01/resort5.jpg (existe no servidor; não ligada nas páginas consultadas) | 960×640 | Rooms, Gallery |
| resort6 | resort6.jpg | 2023/01/resort6.jpg | 960×640 | The Hotel (hero), Gallery |
| swim1–4 | swim1.jpg, swim2.jpg, swim3.jpg, swim4.jpg | 2023/01/swimN.jpg | 638×638 | Home, Dining, Gallery (swim3 e swim1 têm o mesmo tamanho em bytes mas conteúdo distinto, verificado por MD5) |
| cannon | history.jpg | 2023/01/history.jpg | 650×400 | Home, Experiences, History, Gallery |
| museum | Museum1.jpg | 2023/01/Museum1.jpg | 638×638 | Experiences, History, Gallery |
| hotspring | hotspring1.jpg | 2023/01/hotspring1.jpg | 638×638 | Home, Experiences, Gallery |
| cave | NatCave.jpg | 2023/01/NatCave.jpg | 638×638 | Experiences, Gallery |
| trail | TrailWalk.jpg | 2023/01/TrailWalk.jpg | 638×638 | Experiences, Gallery |
| culture | culture.jpg | 2023/01/culture.jpg | 650×400 | Gallery |
| community | community2.jpg | 2023/01/community2.jpg | 650×400 | Gallery (menores: confirmar consentimento/uso) |
| trust | HouseTrust.jpg | 2023/02/HouseTrust.jpg | 638×638 | Home, The Hotel |
| memorial | Aniv1.jpg | 2023/01/Aniv1.jpg | 638×638 | History |
| feast | Feast1.jpg | 2023/01/Feast1.jpg | 638×638 | Gallery |
| aerial | balibo-fort-hotel-a-timor.jpg | 2023/01/balibo-fort-hotel-a-timor.jpg | 550×413 | Home, The Hotel, Gallery |
| map | MapEvents.jpg | 2023/02/MapEvents.jpg | 681×767 | Location (mapa ilustrado oficial) |
| logo | baliboLogoWhite.png | 2023/02/baliboLogoWhite.png | 440×122 | Cabeçalho, rodapé, OG |
| favicon | favBalibo2.png | 2023/02/favBalibo2.png | 158×91 | favicon-32 / apple-touch-icon |
| — | Alimento-Restaurant.jpeg | 2023/02/Alimento-Restaurant.jpeg | 1563×1563 | **Descarregada, não usada** (logótipo com nome do restaurante, que não deve ser usado como nome) |

Notas de qualidade: as fotografias de 638–960 px são pequenas para ecrãs retina; por isso os *heroes* usam só as de 960 px ou mais (e o hero da Home usa a de 2560 px). Pedir ao hotel originais de maior resolução.
Imagens da região de terceiros (Wikimedia Commons etc.): **nenhuma usada**; nada a registar de autoria/licença CC.
Fontes tipográficas: Cormorant Garamond e Hanken Grotesk (Google Fonts, SIL OFL 1.1), self-hosted em `src/assets/fonts/`.
