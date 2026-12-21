# aznews.ai

Projeto do **Curso Dev**: inteligência artificial em diálogo com a fé católica. O repositório entrega uma **landing page** em [Angular](https://angular.dev/) 21 (LTS) com SSR (`@angular/ssr`) e uma API em Express no mesmo servidor.

**Stack:** CSS em `src/styles.css`, fontes Crimson Pro e Source Sans 3, imagem em `public/assets/`, PostgreSQL 19.0.

Instruções para agentes e contexto do repo: [`AGENTS.md`](./AGENTS.md).

## Desenvolvimento

```bash
npm install
cp .env.example .env.development   # ajuste a senha
npm run services:up                # Postgres 19.0 no Docker
npm start
```

Abra [http://localhost:4200](http://localhost:4200). O `npm start` sobe o front e a API (`/api`) na mesma porta, com as variáveis do `.env.development`.

## API

| Rota                 | Resposta                                                                 |
| -------------------- | ------------------------------------------------------------------------ |
| `GET /api/v1/status` | `updated_at` e versão, `max_connections` e `opened_connections` do banco |

## Testes

```bash
npm run services:up
npm test
```

O `npm test` faz o build e os testes E2E sobem o servidor gerado (`dist/aznews/server/server.mjs`), acessando o Postgres local.

## Produção

```bash
npm run build
node --env-file=.env.development dist/aznews/server/server.mjs
```

Na Vercel, a home pré-renderizada é servida como arquivo estático e as demais requisições vão para a função `api/ssr.mjs` (`vercel.json`), que executa o mesmo servidor. A conexão com o banco vem da variável `DATABASE_URL`.

## Lint e formatação

```bash
npm run lint
npm run format
```
