# Instruções do projeto (aznews.ai)

## Sobre o projeto

**aznews.ai** é um projeto do **Curso Dev**. Tema: inteligência artificial em diálogo com a fé católica; catequese como encontro, não como programação (ver copy em `client/src/app/app.html` e metadados em `client/src/index.html`).

Escopo atual: **uma landing page** com imagem em `public/assets/ia-catequese-catolica.jpg`.

## Stack (estado atual do repositório)

| Camada    | Escolha                                                                   |
| --------- | ------------------------------------------------------------------------- |
| Framework | Angular 21 (LTS)                                                          |
| Linguagem | TypeScript                                                                |
| Estilos   | `client/src/styles.css` com variáveis `:root` e `prefers-color-scheme`    |
| Fontes    | Google Fonts: Crimson Pro 600, Crimson Pro 400 itálico, Source Sans 3 400 |
| Imagens   | arquivo em `public/assets/`, servido como asset estático                  |

| API | Node 24 (`node:http`, TypeScript nativo) em `server/` |
| Banco | PostgreSQL 19.0 no Docker (`infra/compose.yaml`, `.env.development`) |

Versões: `package.json`.

Toda rota da API precisa de um teste E2E em `tests/server/api/...` que sobe o servidor real
(`tests/support/api-server.ts`) e acessa o banco real. O caminho do teste espelha a URL,
com um arquivo por método (ex.: `tests/server/api/v1/status/get.spec.ts`).

## Estrutura

```
client/
  src/
    index.html
    styles.css
    main.ts
    app/
      app.ts
      app.html
      app.css
      app.config.ts
server/
  main.ts
  app.ts
  infra/database.ts
  api/v1/status.ts
infra/
  compose.yaml
tests/
  client/        # E2E do front (build + Playwright)
  server/        # E2E da API (servidor + banco reais)
  support/       # utilitários dos testes
public/
  assets/
```

`client/` é o front (Angular) e `server/` é a API (Node); o build do Angular só enxerga `client/`.

Ignorados no git: `node_modules`, `dist`, `.angular/cache` (`.gitignore`).

## Comandos

```bash
npm install
npm run services:up
npm run start:api
npm start
npm test
npm run build
npm run lint
npm run format
```

Desenvolvimento local: `http://localhost:4200` (`README.md`). O build de produção gera `dist/aznews/browser`.
