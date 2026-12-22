# =====================
# Stage 1 - Build
# =====================
FROM node:22-bookworm-slim AS builder
RUN corepack enable

RUN apt-get update && \
    apt-get install -y --no-install-recommends python3 g++ build-essential libsqlite3-dev git && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY . .

RUN yarn install --immutable
RUN yarn tsc
RUN yarn build:backend

# =====================
# Stage 2 - Runtime
# =====================
FROM node:22-bookworm-slim
RUN corepack enable

WORKDIR /app

# Copia os arquivos essenciais de configuração do Yarn 4
COPY --from=builder /app/.yarn ./.yarn
COPY --from=builder /app/.yarnrc.yml ./
COPY --from=builder /app/package.json ./
COPY --from=builder /app/yarn.lock ./

# Copia e extrai o backend compilado
COPY --from=builder /app/packages/backend/dist/bundle.tar.gz ./
RUN tar xzf bundle.tar.gz && rm bundle.tar.gz

# Agora, como temos o .yarn e o lock, o yarn consegue "focar" sem baixar nada da internet
RUN yarn workspaces focus --production --all

COPY --from=builder /app/app-config*.yaml ./
COPY --from=builder /app/examples/ ./examples/

# O grupo 0 recebe leitura, mas NÃO escrita: o backend não precisa alterar os
# próprios arquivos (as tarefas do scaffolder trabalham em /tmp).
RUN chown -R root:0 /app && chmod -R g=u,g-w,o-w /app

# Nunca roda como root.
USER 1001:0

ENV NODE_ENV=production
# Exigido pelo scaffolder no Node 20+ para renderizar os templates (isolated-vm).
ENV NODE_OPTIONS="--no-node-snapshot"
EXPOSE 7007

CMD ["node", "packages/backend", "--config", "app-config.yaml", "--config", "app-config.prod.yaml"]
