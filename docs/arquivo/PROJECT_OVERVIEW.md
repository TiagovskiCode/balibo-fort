# Balibó Fort Hotel — Visão geral do projeto

**Objetivo:** website institucional e de descoberta do Balibó Fort Hotel (Timor-Leste), posicionado como *Historic Boutique Retreat*. Foco em atmosfera, história, quartos, restauração, experiências e encaminhamento para reserva.

**Âmbito desta fase (A, C e início da D):** fundações técnicas, design system, estrutura global, esqueletos das 10 páginas com layout final, galeria com lightbox, testes e capturas. **Não** há conteúdo factual: tudo o que é facto está marcado `[PENDING: …]`.

**Fora de âmbito (proibido nesta fase):** commits, push, deploy, contactos com o hotel, motor de reservas, formulários que recolham dados, bases de dados, ELEVATE Operations.

## Papéis
| Papel | Responsabilidade |
|---|---|
| Manager | Orquestra; confirma sistema de reservas, domínio, conteúdo final |
| Lead Researcher | `OFFICIAL_RESEARCH.md` (factos verificados) |
| Business Strategist | `DIGITAL_STRATEGY.md` |
| Developer & QA (esta sessão, `session_01G8SsYiCEio61nj1jjsBPoT`) | Único a escrever código |
| Auditor independente | Revisão só de leitura, sessão separada |

## Páginas
Home · The Hotel · Rooms & Stay · Dining · History · Experiences · Gallery · Location & Contact · Booking · 404.

## Como correr
```
npm install        # apenas playwright-core (dev), local ao projeto
npm run build      # gera dist/
npm run serve      # http://127.0.0.1:4173/
npm test           # build + testes estáticos + testes de browser
npm run screenshots
```
