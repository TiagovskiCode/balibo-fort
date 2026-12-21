# Relatório de implementação

Data: 21-12-2026. Trabalho só local: nada foi publicado, enviado para um repositório ou alterado em contas externas. Não há commits.

## Mapa do site

| Página | Endereço | Papel |
|---|---|---|
| Início | `/` | Apresenta o hotel e o restaurante com peso igual |
| Rooms | `/rooms-and-stay/` | Quartos, o que está incluído, reserva |
| Restaurant | `/dining/` | Cozinha, sala, bar, reserva de mesa |
| The hotel | `/the-hotel/` | Fort House, piscina, jardins, parceria social |
| The fort | `/history/` | História, restauro, museu, 1975 |
| Around Balibó | `/experiences/` | Trilho, gruta, termas |
| Events (**nova**) | `/events/` | Centro de eventos e jardins |
| Gallery | `/gallery/` | 29 fotografias com visualizador |
| Find us | `/location-and-contact/` | Como chegar e contactos |
| Book | `/booking/` | Quarto, mesa ou evento num só sítio |
| 404 | `/404.html` | Erro |

Os endereços antigos não mudaram, por isso não são precisos redirecionamentos.

## Percursos

| Visitante | Caminho | Ação final |
|---|---|---|
| Hotel | Início → Rooms | Motor de reservas oficial, em separador novo |
| Restaurante | Início → Restaurant | Telefonar, ou email já com data, hora, pessoas e alergias por preencher |
| Património | Início → The fort → Find us | Telefonar ou ver direções |
| Geral | Início → Find us | Contacto |

## Estrutura técnica

```
src/site.config.mjs    contactos, reserva, emails preenchidos, lista de páginas e metadados
src/images.mjs         registo das fotografias e textos alternativos
src/content/en/        conteúdo de cada página
src/partials/          cabeçalho, rodapé, barra do telemóvel, esqueleto
src/assets/css/        fontes → tokens → base → layout → componentes → secções
src/assets/js/         menu, visualizador, antes e depois (6 KB no total)
scripts/               geração, servidor, testes, medições, capturas
dist/                  site gerado (não editar)
```

Marcas usadas no conteúdo: `{{p:id}}` ligação, `{{book:texto}}` reserva, `{{mail:texto|room/table/event|classe}}` email preenchido, `{{img:chave|proporção|tamanhos|eager|posição}}` fotografia, `{{gi:chave|w2}}` fotografia da galeria.

O gerador converte todos os caminhos em relativos, para o site abrir no Live Server a partir de `dist/index.html`.

## SEO

- Título e descrição próprios por página, com "Balibo" sem acento onde as pessoas o escrevem assim.
- Canonical, Open Graph, `sitemap.xml` e `robots.txt`.
- Dados estruturados `Hotel`, `Restaurant` e `BreadcrumbList`. Sem preços, horários, avaliações, prémios nem coordenadas, porque não estão confirmados.

## Segurança e privacidade

Sem formulários, cookies, rastreamento ou pedidos a terceiros. Ligações externas com `rel="noopener"`. Dependências só de desenvolvimento, sem vulnerabilidades conhecidas (`npm audit`).

No alojamento, recomenda-se: HTTPS com HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` e uma `Content-Security-Policy` com `default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:`.

## Decisões a conhecer

| Decisão | Motivo |
|---|---|
| O restaurante não tem o nome "Alimento" no site | Uma decisão anterior (D-24) pedia para não o usar. O logótipo oficial tem esse nome; se for confirmado, basta mudar os títulos e o nome nos dados estruturados |
| "Centuries-old" em vez de uma idade | As fontes oficiais não concordam |
| Os espaços de eventos são publicados | O Balibó House Trust descreve-os; falta o hotel confirmar que continuam iguais |
| Pedidos por telefone e email, sem formulário | Um formulário precisa de servidor, política de privacidade e alguém a responder |

## A confirmar pelo hotel

**Antes de publicar**

1. Autorização escrita para usar as fotografias (hotel e Balibó House Trust), incluindo as que mostram pessoas: `pousada-maliana.jpg` e `Aniv1.jpg`.
2. Fazer uma reserva de teste no motor de reservas. Responde, mas o fluxo não foi testado.
3. Centro de eventos: 60 lugares sentados, 250 pessoas nos jardins, equipamento e catering.
4. Se o restaurante aceita clientes de fora e se as reservas de mesa chegam por este telefone e email.
5. Domínio final. O endereço `balibofort.com` não responde; o site usa `baliboforthotel.com`.
6. Aprovação do texto sobre 1975 pelo Balibó House Trust.
7. Entidade legal e política de privacidade, se forem exigidas.

**Para melhorar o site**

8. Nome do restaurante, ementa, horários e opções alimentares.
9. Horas de entrada e saída, camas, crianças, pagamento, cancelamento e acessibilidade.
10. Idade do forte a usar.
11. Fotografias maiores dos quartos, dos passeios, do portão e do centro de eventos: hoje têm entre 638 e 960 px.
12. Horário e entrada do Museu dos Veteranos.
13. Versões em português e tétum. O gerador já suporta vários idiomas.
