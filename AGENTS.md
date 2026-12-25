# Instruções do projeto (aznews.ai)

## Comportamento do agente

- Responder sempre em português brasileiro.
- Atuar como orquestrador de agents: delegar as tarefas a subagents, priorizando a eficiência no consumo de tokens (tarefas simples, buscas e mudanças mecânicas vão para modelos mais leves e rápidos).
- Usar modelos mais sofisticados quando a tarefa for crítica (arquitetura, segurança, bugs difíceis, mudanças de alto risco).

## Sobre o projeto

**aznews.ai** é um projeto do **Curso Dev**. Tema: inteligência artificial em diálogo com a fé católica; catequese como encontro, não como programação (ver copy em `src/app/app.html` e metadados em `src/index.html`).

Escopo atual: **uma landing page** com imagem em `public/assets/ia-catequese-catolica.jpg`.

## Stack (estado atual do repositório)

| Camada    | Escolha                                                                      |
| --------- | ---------------------------------------------------------------------------- |
| Framework | Angular 22 com SSR (`@angular/ssr`)                                          |
| Runtime   | Node.js 26 (`engines.node` no `package.json`, `.nvmrc`)                      |
| Linguagem | TypeScript                                                                   |
| Estilos   | `src/styles.css` com variáveis `:root` e `prefers-color-scheme`              |
| Fontes    | Google Fonts: Crimson Pro 600, Crimson Pro 400 itálico, Source Sans 3 400    |
| Imagens   | arquivo em `public/assets/`, servido como asset estático                     |
| API       | Express no `src/server.ts`, rotas em `src/server/api/router.ts`              |
| Banco     | PostgreSQL 19.0 no Docker (`infra/compose.yaml`), conexão via `DATABASE_URL` |
| Deploy    | Vercel: estáticos + função `api/ssr.mjs` (`vercel.json`)                     |

Versões: `package.json`.

Toda rota da API precisa de um teste E2E em `tests/server/api/...` que sobe o servidor real
(`tests/support/app-server.ts`) e acessa o banco real. O caminho do teste espelha a URL,
com um arquivo por método (ex.: `tests/server/api/v1/status/get.spec.ts`).

Testes não usam mocks, spies nem stubs (`vi.mock`, `vi.fn`, `vi.spyOn`, `vi.stubGlobal`,
`vi.stubEnv` etc.): o ESLint bloqueia em `tests/` via `vitest/no-restricted-vi-methods`. Fake timers
(`vi.useFakeTimers`, `vi.setSystemTime` etc.) são permitidos para testes que dependem de tempo; com
servidor, `fetch` e banco reais, restaure o relógio (`vi.useRealTimers()`) ao fim do teste e evite
deixá-lo falso durante chamadas de rede. Todo teste precisa ter ao menos uma asserção
(`expect.requireAssertions` no `vitest.config.ts`).

## Segurança de dependências

Scripts de instalação (`install`, `postinstall`) de dependências ficam bloqueados: só rodam os
aprovados em `allowScripts` no `package.json`, e `.npmrc` (`strict-allow-scripts=true`) faz a
instalação falhar se aparecer um script sem decisão. Hoje nenhum é necessário (todos negados).

Para aprovar um script (`npm install-scripts approve <pkg>`), antes:

1. Provar que é estritamente necessário: instalação limpa com o pacote bloqueado e build, lint,
   testes e `npm start` quebrando sem ele.
2. Conferir a origem (`npm view <pkg>`): repositório oficial, mantenedores esperados e, de
   preferência, proveniência SLSA ligada ao commit e ao workflow que gerou o pacote.
3. Ler o script que vai rodar e confirmar que só compila ou valida, sem rede nem escrita fora do pacote.
4. Confirmar que não há advisory aberto (`npm audit`) nem troca suspeita de mantenedor.
5. Aprovar com versão fixada (`pkg@x.y.z`, padrão do npm) e registrar o motivo no PR.

O workflow `security.yml` dispara em todo PR, na `main` e semanalmente (o ruleset exige o check,
então o gatilho não pode ter filtro de caminhos). Em PR e push, as etapas pesadas só rodam se
`package.json`, `package-lock.json`, `.npmrc` ou o próprio `security.yml` mudaram; sem mudança o
job passa em segundos. A execução semanal sempre audita tudo: `npm audit signatures`,
`npm audit --omit=dev --audit-level=high` (bloqueia) e `npm audit` de desenvolvimento (só aviso
em PR; na execução semanal falha a partir de high).

Atualizações de dependências:

- As versões do projeto são controladas por nós: o Dependabot **não** abre PRs de atualização de
  versão (`open-pull-requests-limit: 0` em `.github/dependabot.yml`). Subir versão é decisão do
  mantenedor, em PR próprio (`npm update`, `ng update`).
- O Dependabot só abre PRs de **segurança**, quando sai advisory para algo que usamos.
- Patch e minor desses PRs entram em auto-merge (`dependabot-auto-merge.yml`): o merge acontece
  sozinho depois da aprovação do code owner e dos checks verdes.
- Majors não têm auto-merge. Os do Angular, `angular-eslint` e TypeScript são fechados, porque
  exigem `ng update`; o workflow `angular-update.yml` abre uma issue por mês quando houver major
  novo do Angular.
- Nunca atualizar pacotes do Angular pela metade: use `ng update` e revise as migrações.

## Estrutura

```
src/
  index.html
  styles.css
  main.ts              # entrada do navegador
  main.server.ts       # entrada da renderização no servidor
  server.ts            # servidor Express: /api, estáticos e SSR
  app/                 # front (componentes e configs do Angular)
  server/              # back (só roda no servidor)
    api/router.ts      # rotas da API
    api/v1/status.ts
    database/database.ts
api/
  ssr.mjs              # função da Vercel que reaproveita o servidor do build
infra/
  compose.yaml
tests/
  app/                 # E2E do front, espelha src/app (servidor real + Playwright)
  server/              # E2E da API, espelha src/server (servidor + banco reais)
  support/             # utilitários dos testes
public/
  assets/
```

`src/app/` não pode importar de `src/server/`: esse código usa Node e o banco e não deve ir para o bundle do navegador.

Ignorados no git: `node_modules`, `dist`, `.angular/cache` (`.gitignore`).

## Comandos

```bash
npm install
npm run services:up
npm start
npm test
npm run build
npm run lint
npm run format
```

Desenvolvimento local: `http://localhost:4200` (`README.md`). O build de produção gera `dist/aznews/browser` (estáticos) e `dist/aznews/server/server.mjs` (servidor).

## Fluxo de trabalho (GitHub Flow)

Seguir sempre o GitHub Flow:

1. Antes de começar, atualizar a `main` (`git checkout main && git pull --ff-only`) e criar a branch de trabalho a partir dela.
2. Nunca commitar direto na `main`: todo trabalho vai em uma branch curta, com nome descritivo (ex.: `feat/...`, `fix/...`, `docs/...`, `refactor/...`).
3. Commits no padrão Conventional Commits (`commitlint.config.mjs`).
4. Abrir um Pull Request para a `main` e fazer o merge por ele.
5. Depois do merge, apagar a branch remota e a local, e voltar para a `main` atualizada:

```bash
git push origin --delete <branch>
git checkout main && git pull --ff-only
git branch -d <branch>
```
