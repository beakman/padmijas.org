# syntax=docker/dockerfile:1

FROM node:24-slim AS build
WORKDIR /app

# Install exactly the pnpm version declared in package.json ("packageManager")
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN npm install -g "$(node -p "require('./package.json').packageManager.split('+')[0]")"
RUN pnpm install --prod --frozen-lockfile

COPY . .

# Pages are pre-rendered from Directus. The other variables in .env.example are
# only read at runtime and are not stored in the image.
ARG DIRECTUS_URL
ARG DIRECTUS_TOKEN

# Keep this RUN free of --mount=type=secret: Coolify adds its own build secrets
# only to RUN lines that do not have one.
RUN pnpm build

FROM node:24-slim AS runtime
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4321

COPY --from=build --chown=node:node /app/package.json ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist

USER node
EXPOSE 4321

# Coolify keeps the previous release running if this does not pass
HEALTHCHECK --interval=10s --timeout=5s --start-period=10s --retries=5 \
  CMD ["node", "-e", "fetch(`http://127.0.0.1:${process.env.PORT}/health`).then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]

CMD ["node", "./dist/server/entry.mjs"]
