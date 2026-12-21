# Balibó Fort Hotel, website

HTML, CSS e JavaScript puros, gerados por um script Node.

**Ver o site no VS Code:** abrir `dist/index.html`, `Ctrl+Shift+P`, "Live Server: Open with Live Server".

**Rever a abertura:** passa uma vez por sessão; acrescentar `?intro` ao endereço (`/dist/index.html?intro`).

**Alterar o site:** editar em `src/` e gerar de novo. Não editar `dist/`.

```
npm install          # uma vez
npm run build        # gera dist/
npm run serve        # http://127.0.0.1:4173
npm test             # gera e corre todos os testes
npm run screenshots  # capturas em docs/screenshots/
```

## GitHub Pages

O `dist/` não vai para o GitHub (está no `.gitignore`): é gerado de novo a cada publicação por [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

1. No repositório, **Settings → Pages → Build and deployment → Source: "GitHub Actions"** (uma vez).
2. `git push` para `main`. O separador **Actions** mostra a publicação; o site fica em `https://<utilizador>.github.io/balibo-fort/`.

A versão publicada é de demonstração: leva `noindex` e `robots.txt` a bloquear motores de busca (`BUILD_PREVIEW=1`), e a página 404 usa o prefixo `/balibo-fort` (`BASE_PATH`). O `npm run build` normal não muda nada disto.

Os testes de acessibilidade precisam de `npm install --no-save axe-core`; as medições (`node scripts/lighthouse.mjs dist etiqueta home`) precisam de `npm install --no-save lighthouse`.

## Documentação

- [Relatório de implementação](docs/IMPLEMENTATION_REPORT.md): mapa do site, estrutura e o que falta confirmar
- [Auditoria e fotografias](docs/PROJECT_AUDIT.md)
- [Pesquisa do negócio](docs/BUSINESS_RESEARCH.md)
- [Sistema de design](docs/DESIGN_SYSTEM.md)
- [Conformidade com as Full Skills](docs/FULL_SKILLS_COMPLIANCE.md)
- [Controlo de qualidade](docs/QUALITY_ASSURANCE.md)
- [Arquivo das rondas anteriores](docs/arquivo/)
