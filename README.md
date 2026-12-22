# Backstage — Portal do Desenvolvedor

Portal de desenvolvedor baseado no [Backstage](https://backstage.io) (v1.58), com interface em português.

## O que tem além do Backstage padrão

- **Interface em pt-BR** (`packages/app/src/translations`). O inglês continua disponível em Configurações > Aparência > Idioma.
- **Tema próprio** claro e escuro, com cabeçalho liso e rodapé (`packages/app/src/theme`). Troque as cores e o texto do rodapé em `appTheme.ts` e `app.css`.
- **Campos customizados do Scaffolder** (`packages/app/src/components`):
  - `TimerField`: registra quando o formulário foi aberto. Junto com a ação `util:calculate-time` (`plugins/scaffolder/actions`), mostra quanto tempo a criação levou.
  - `NomeNormalizado`: converte maiúsculas para minúsculas e `_` para `-` enquanto a pessoa digita.
- **Política de permissão** (`packages/backend/src/modules/permissionPolicy.ts`): tudo liberado, exceto cancelar tarefas do Scaffolder criadas por outra pessoa.
- **Acesso por HTTP**: `polyfills.ts` e `upgrade-insecure-requests: false` permitem abrir o portal por `http://IP:7007` sem tela em branco.

O login é só de convidado (`guest`). Para usar um provedor real (GitHub, OIDC etc.), veja a [documentação de autenticação](https://backstage.io/docs/auth/).

## Pré-requisitos

- Node.js 20 ou 22
- Yarn 4 (`corepack enable`)
- Docker e Docker Compose, para rodar com Postgres

## Rodando localmente

```bash
yarn install
yarn start
```

O frontend abre em http://localhost:3000 e o backend em http://localhost:7007. O banco é SQLite em memória, então os dados somem a cada reinício.

As configurações são lidas de:

| Arquivo | Uso |
| --- | --- |
| `app-config.yaml` | Base, usada sempre |
| `app-config.local.yaml` | Ajustes da sua máquina, carregado automaticamente pelo `yarn start` (está no `.gitignore`) |
| `app-config.prod.yaml` | Produção: Postgres e URL pública, carregado pelo Dockerfile |

## Rodando com Docker

```bash
cp .env.example .env   # preencha POSTGRES_PASSWORD (e APP_BASE_URL, se não for localhost)
docker compose up -d --build
```

O portal fica em http://localhost:7007, com o Postgres no mesmo compose.

## Estrutura

```
packages/app        frontend (React)
packages/backend    backend (Node.js)
plugins/scaffolder  ação util:calculate-time
examples/           catálogo e template de exemplo
```

## Comandos úteis

```bash
yarn tsc         # checagem de tipos
yarn test:all    # testes
yarn lint:all    # lint
```
