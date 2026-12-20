# aznews.ai

Projeto do **Curso Dev**: inteligência artificial em diálogo com a fé católica. O repositório entrega uma **landing page** em [Angular](https://angular.dev/) 21 (LTS) e TypeScript.

**Stack:** CSS em `client/src/styles.css`, fontes Crimson Pro e Source Sans 3, imagem em `public/assets/`.

Instruções para agentes e contexto do repo: [`AGENTS.md`](./AGENTS.md).

## Desenvolvimento

```bash
npm install
cp .env.example .env.development   # ajuste a senha
npm run services:up                # Postgres 19.0 no Docker
npm run start:api                  # API em http://127.0.0.1:3000
npm start
```

Abra [http://localhost:4200](http://localhost:4200). O `ng serve` repassa `/api` para a API (`proxy.conf.json`).

## API

| Rota                 | Resposta                                                                 |
| -------------------- | ------------------------------------------------------------------------ |
| `GET /api/v1/status` | `updated_at` e versão, `max_connections` e `opened_connections` do banco |

## Testes

```bash
npm run services:up
npm test
```

Os testes E2E sobem o servidor da API de verdade e consultam o Postgres local.

## Produção

```bash
npm run build
```

Os arquivos estáticos ficam em `dist/aznews/browser`.

## Lint e formatação

```bash
npm run lint
npm run format
```
