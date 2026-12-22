# Backstage — Portal do Desenvolvedor

Portal de desenvolvedor baseado no [Backstage](https://backstage.io) (v1.58), com interface em português.

## O que tem além do Backstage padrão

- **Interface em pt-BR** (`packages/app/src/translations`). O inglês continua disponível em Configurações > Aparência > Idioma.
- **Visual estilo GitHub**, claro e escuro (`packages/app/src/theme`): barra superior com abas no lugar do menu lateral, conteúdo centralizado e cores do Primer. As cores ficam em `appTheme.ts` (`lightColors` / `darkColors`) e `app.css`.
- **Catálogo e Configurações próprios** (`packages/app/src/components/catalog/CatalogPage.tsx` e `settings/SettingsPage.tsx`): filtros em linha acima da lista e menu de seções à esquerda.
- **Mapa de aplicações** (aba Mapa, `packages/app/src/components/map/MapPage.tsx`): todas as aplicações e as ligações entre elas num grafo. Clicar numa aplicação (na lista ou no grafo) mostra só o que está ligado a ela; Shift+clique abre a aplicação no catálogo. O link (`/mapa?foco=...`) pode ser compartilhado.
- **Template que publica no GitHub** (`examples/template`): cria o repositório, faz o push e registra a aplicação no catálogo, já com as ligações escolhidas no formulário (sistema, "Depende de" e "Consome APIs").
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

Para o template conseguir criar repositórios no GitHub, copie o `.env.example` para `.env` e preencha `GITHUB_TOKEN` (o `yarn start` lê o `.env`). Sem o token o portal funciona normalmente, mas o passo "Publicar no GitHub" falha.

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
examples/           catálogo, aplicações ligadas (apps.yaml) e template de exemplo
```

## Comandos úteis

```bash
yarn tsc         # checagem de tipos
yarn test:all    # testes
yarn lint:all    # lint
```

## Ligações entre aplicações

As ligações que aparecem no Mapa e no grafo de relações vêm do `catalog-info.yaml` de cada aplicação:

```yaml
spec:
  system: loja-online                 # faz parte do sistema
  dependsOn:                          # usa outra aplicação ou recurso
    - component:pagamentos-service
    - resource:pedidos-db
  providesApis: [pedidos-api]         # expõe uma API
  consumesApis: [auth-api]            # chama a API de outra aplicação
```

Aplicações criadas pelo template já saem com essas listas preenchidas. Para ligar aplicações que já existem, edite o `catalog-info.yaml` no repositório (o botão "Editar ligações" do Mapa abre o arquivo no GitHub) e faça commit: o catálogo atualiza sozinho em alguns minutos.

`examples/apps.yaml` traz um conjunto de aplicações de exemplo já ligadas entre si. Apague o arquivo e a entrada dele no `app-config.yaml` (e no `app-config.prod.yaml`) quando tiver as suas.
