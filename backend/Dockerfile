# Multi-stage production Dockerfile for SkillSkuul Backend
# Base: Node.js 22 LTS (Alpine) — supported by NestJS 11 and Prisma 6.19.3
#
# Build targets:
#   - migrator: includes pinned Prisma CLI (6.19.3) for explicit `prisma migrate deploy`
#   - runner (default): lean API runtime image without devDependencies or Prisma CLI

# --- Stage 1: Install dependencies & build ---
FROM node:22-alpine AS builder

WORKDIR /app

# OpenSSL is required by Prisma engines on Alpine Linux
RUN apk add --no-cache openssl

# Copy dependency manifests and Prisma schema first for layer caching
COPY package.json package-lock.json ./
COPY prisma ./prisma/

# Reproducible install (includes devDependencies and pinned Prisma CLI 6.19.3)
RUN npm ci

# Generate Prisma Client without connecting to a database
RUN npx prisma generate

# Copy application source and TypeScript configs
COPY nest-cli.json tsconfig.json tsconfig.build.json ./
COPY src ./src/

# Compile NestJS production build to dist/
RUN npm run build

# --- Stage 2: Dedicated migration job image (retains pinned Prisma CLI) ---
FROM node:22-alpine AS migrator

WORKDIR /app

ENV NODE_ENV=production

RUN apk add --no-cache openssl

# Keep full node_modules (including pinned prisma@6.19.3) and committed schema/migrations
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/prisma ./prisma
COPY --from=builder --chown=node:node /app/package.json ./package.json

USER node

# Supply DATABASE_URL securely at runtime via secret manager or CI/CD env injection.
# Never bake secrets or .env files into this image.
CMD ["npx", "prisma", "migrate", "deploy"]

# --- Stage 3: Prune devDependencies for lean API runtime ---
FROM builder AS pruner

RUN npm prune --omit=dev

# --- Stage 4: Minimal non-root API runtime image (default target) ---
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

RUN apk add --no-cache openssl

# Copy only production runtime artifacts (never copy .env or secrets)
COPY --from=pruner --chown=node:node /app/node_modules ./node_modules
COPY --from=pruner --chown=node:node /app/dist ./dist
COPY --from=pruner --chown=node:node /app/prisma ./prisma
COPY --from=pruner --chown=node:node /app/package.json ./package.json

USER node

EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "const http=require('http');const req=http.get('http://127.0.0.1:'+(process.env.PORT||4000)+'/api/v1/health/live',res=>process.exit(res.statusCode===200?0:1));req.on('error',()=>process.exit(1));req.setTimeout(4000,()=>{req.destroy();process.exit(1);});"

# Migrations are NOT executed automatically on API container startup.
# Run the dedicated `migrator` target explicitly before rolling traffic.
CMD ["node", "dist/main"]
