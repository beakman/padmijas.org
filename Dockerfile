# syntax=docker/dockerfile:1

FROM node:24-slim AS build
WORKDIR /app

# Install exactly the pnpm version declared in package.json ("packageManager")
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN npm install -g "$(node -p "require('./package.json').packageManager.split('+')[0]")"
RUN pnpm install --prod --frozen-lockfile

COPY . .

# Astro pre-renders pages from Directus and inlines import.meta.env.* at build
# time, so these are needed here and not only at runtime.
ARG DIRECTUS_URL
ARG DIRECTUS_TOKEN
ARG BREVO_API_URL
ARG BREVO_API_KEY
ARG RECIPIENT_EMAIL
ARG BCC_EMAIL
ARG RECAPTCHA_SITE_KEY
ARG RECAPTCHA_SECRET_KEY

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
CMD ["node", "./dist/server/entry.mjs"]
