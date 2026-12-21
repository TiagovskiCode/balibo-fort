# Auditoria do projeto

Data: 21-12-2026. Estado encontrado antes do primeiro redesenho. A versão intermédia ("a casa", vermelho-escuro) foi recusada por não ter ambição suficiente e está em [`arquivo/direcao-casa/`](arquivo/direcao-casa/). Cópia integral desse estado: `.cache/baseline-2026-12-21/` (fora do git). Documentos das rondas anteriores: [`arquivo/`](arquivo/).

## O que existia

Site estático em HTML, CSS e JavaScript puros, gerado por um script Node sem framework: 10 páginas, menu móvel, galeria com visualizador, imagens AVIF/WebP/JPEG, fontes no próprio site e testes automáticos. A base técnica era boa e foi mantida.

## Problemas encontrados

| Gravidade | Problema | O que foi feito |
|---|---|---|
| Alta | Aspeto genérico: Cormorant, creme, verde-floresta e bronze, a combinação mais comum em sites de hotéis feitos por modelo | Sistema visual novo, tirado dos materiais da casa |
| Alta | Etiqueta em maiúsculas sobre cada título, blocos texto/imagem sempre iguais, cartões, faixas centradas | Removidos; composições diferentes por secção |
| Alta | Restaurante com pouco peso e poucas fotografias | Página própria com identidade, seis fotografias e reserva de mesa; ação "Reserve a table" ao lado de "Book a room" no telemóvel |
| Alta | Fotografias de 960 px esticadas a toda a largura | Originais grandes (até 6000 px) encontrados no site do Balibó House Trust, em `wp-content/uploads/2018/07/`; guardados como `trust/*-full.jpg`, até 3000 px |
| Média | Espaços para eventos ausentes do site | Página nova, com base no Balibó House Trust |
| Média | Caminhos absolutos: o site aparecia sem estilo no Live Server | Caminhos relativos gerados no build |
| Média | Animação de entrada em todas as secções | Removida |
| Média | Ponto de quebra do menu diferente em CSS e JavaScript | Igualado (75rem) |
| Baixa | Sem dados estruturados | Adicionados, só com factos confirmados |
| Baixa | Documentação repetida e contraditória em 13 ficheiros | Consolidada em seis; o resto está arquivado |

## O que foi mantido

Endereços das páginas, logótipo oficial, contactos, motor de reservas, gerador, sistema de imagens, visualizador em `<dialog>`, ausência de formulários e de rastreamento.

## Fotografias

Todas vêm do site do hotel ou do Balibó House Trust. **A licença de uso continua por confirmar por escrito com os dois.** Não há imagens de banco nem geradas por IA.

| Origem | Ficheiros em `src/assets/img/official/` |
|---|---|
| `baliboforthotel.com/wp-content/uploads/2024/` | 8-Room, 18/19/20-Alimento, 23/24/26-Lawn, DSC05317, DSC05391, DSC06036 |
| `baliboforthotel.com/wp-content/uploads/2023/` | 12633742-cannon, DJI_0202-2, resort1–3 e 5, resort2-1, restoBG, pousada-maliana, Unknown-4/6/7/9/11, Museum1, hotspring1, NatCave, TrailWalk, HouseTrust, Aniv1, MapEvents, logótipo e ícone |
| `balibohouse.com/wp-content/uploads/` | tudo na pasta `trust/` |

O registo do que é publicado está em [`src/images.mjs`](../src/images.mjs). Ficam na pasta mas **não** são publicadas:

| Fotografia | Motivo |
|---|---|
| `community2.jpg` | Estudantes; sem consentimento confirmado |
| `Feast1.jpg`, `culture.jpg` | Local por confirmar |
| `DJI_0035_D` | Marca de cerveja visível nos guarda-sóis |
| `resort4`, `resort6`, `swim1–4`, `history.jpg`, `balibo-fort-hotel-a-timor.jpg` | Substituídas por versões melhores |

Não foram copiadas para o projeto: imagens com marca de água de Keith Nyberg Photography, o fundo de floresta do site oficial (não parece ser do local) e fotografias de crianças.
