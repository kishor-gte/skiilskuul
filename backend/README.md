# SkillSkuul Backend

Production-oriented modular monolith REST API built with **NestJS 11**, **TypeScript (strict mode)**, **PostgreSQL**, and **Prisma ORM 6**.

> **Current Status:** Phase 9 documentation & API contract finalization complete. Business-specific modules, roles, and domain tables remain intentionally omitted until business requirements are approved.

## Documentation Index

- [ARCHITECTURE.md](file:///c:/Users/user/Desktop/skiilskuul/backend/ARCHITECTURE.md) — System architecture, request lifecycle, API contract & response examples
- [SECURITY.md](file:///c:/Users/user/Desktop/skiilskuul/backend/SECURITY.md) — Consolidated security controls, CSRF, secrets & known limitations
- [DATABASE.md](file:///c:/Users/user/Desktop/skiilskuul/backend/DATABASE.md) — Implemented generic schema (`users`, `refresh_sessions`), ERD & migration safety
- [ENVIRONMENT.md](file:///c:/Users/user/Desktop/skiilskuul/backend/ENVIRONMENT.md) — Complete environment variable reference
- [AUTHENTICATION_ARCHITECTURE.md](file:///c:/Users/user/Desktop/skiilskuul/backend/AUTHENTICATION_ARCHITECTURE.md) — Phase 5 auth decisions & atomic rotation flow
- [AUTHENTICATION_SECURITY.md](file:///c:/Users/user/Desktop/skiilskuul/backend/AUTHENTICATION_SECURITY.md) — Auth security controls & CSRF mitigation details

## Supported Runtime

- **Node.js:** `22` LTS (pinned in [`.nvmrc`](file:///c:/Users/user/Desktop/skiilskuul/backend/.nvmrc); `engines: >=22 <23`)
- **npm:** `>=10.0.0` (use `npm ci` in CI/CD and Docker for reproducible installs)
- **PostgreSQL:** `17` (Docker Compose) / `18` (local host verified)
- **Prisma:** `6.19.3`

## Local Development Setup

```bash
cd backend
npm ci
cp .env.example .env
# Edit .env locally with your PostgreSQL credentials and a generated JWT_ACCESS_SECRET
npm run prisma:generate
npm run start:dev
```

Generate a strong JWT secret locally:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

## Environment Configuration

| Variable | Dev Default | Required in Prod | Description |
| :--- | :--- | :--- | :--- |
| `NODE_ENV` | `development` | Yes (`production`) | Runtime environment |
| `PORT` | `4000` | No | HTTP server port |
| `API_PREFIX` | `api` | No | Global API prefix (URI versioned at `/v1`) |
| `LOG_LEVEL` | `log` | No | `error`, `warn`, `log`, `debug`, `verbose` |
| `CORS_ORIGINS` | `http://localhost:3000` | Yes (no `*`) | Comma-separated allowlist of origins |
| `BODY_LIMIT` | `1mb` | No | Max JSON / URL-encoded body size |
| `THROTTLE_TTL_MS` | `60000` | No | Rate-limit window (ms) |
| `THROTTLE_LIMIT` | `100` | No | Max requests per IP per window |
| `SWAGGER_ENABLED` | `true` (dev) / `false` (prod) | No | Controls `/api/docs` availability |
| `DATABASE_URL` | *(set locally)* | **Yes** | PostgreSQL connection string |
| `JWT_ACCESS_SECRET` | *(generate locally)* | **Yes (>=32 chars)** | HS256 signing secret |
| `JWT_ACCESS_EXPIRES_IN` | `15m` | No | Short-lived access JWT TTL |
| `JWT_ISSUER` | `skillskuul-api` | No | Expected JWT `iss` claim |
| `JWT_AUDIENCE` | `skillskuul-client` | No | Expected JWT `aud` claim |
| `REFRESH_TOKEN_TTL_DAYS` | `7` | No | Refresh session lifetime (`1–90` days) |
| `REFRESH_COOKIE_NAME` | `refresh_token` | No | `HttpOnly` refresh cookie name |
| `COOKIE_SAME_SITE` | `lax` | No | `lax`, `strict`, or `none` |
| `COOKIE_SECURE` | `false` (dev) | **Forced `true`** | Always `true` in production and with `SameSite=none` |

### Secret Management
- Never commit `.env` or place real secrets in `.env.example`, `Dockerfile`, or CI YAML.
- Provision production secrets externally via your platform secret manager (AWS Secrets Manager, GCP Secret Manager, Azure Key Vault, Doppler, Vault, or environment injection).

## Health & Readiness Endpoints

All health routes are marked `@Public()` and expose zero credentials or host details:

| Endpoint | Purpose | Failure Behavior |
| :--- | :--- | :--- |
| `GET /api/v1/health` | Combined app + DB status (`connected` / `disconnected` / `not_configured`) | Returns `200` with `status: "degraded"` when DB is unreachable |
| `GET /api/v1/health/live` | Liveness probe (process running; no DB query) | Container restart probe |
| `GET /api/v1/health/ready` | Readiness probe (`SELECT 1` against PostgreSQL) | Returns **`503 Service Unavailable`** when DB is disconnected |

## Operational Logging

`HttpLoggingMiddleware` wraps every HTTP request (including global-guard `401` rejections and router-level `404` responses) and emits structured JSON on `res.once('finish')` (with `close` handling for aborted connections and full listener cleanup). It preserves `x-request-id`, sanitizes sensitive query parameters, and never logs passwords, tokens, cookies, authorization headers, or request bodies.

## Docker Build & Run

`Dockerfile` uses a multi-stage `node:22-alpine` build with two runnable targets:
- **`runner` (default):** Lean non-root API runtime image (devDependencies pruned; no automatic migrations on startup).
- **`migrator`:** Dedicated non-root migration job image retaining the pinned Prisma CLI (`6.19.3`) and the exact same committed `prisma/` schema and migrations.

```bash
# Build API runtime image (from backend/)
docker build --target runner -t skillskuul-backend:local .

# Run API container (supply secrets externally via env file or secret manager)
docker run --rm -p 4000:4000 --env-file .env skillskuul-backend:local

# Build dedicated migration job image (from backend/)
docker build --target migrator -t skillskuul-backend-migrator:local .

# Run production migrations explicitly (inject DATABASE_URL from secret manager / CI)
docker run --rm -e DATABASE_URL="$DATABASE_URL" skillskuul-backend-migrator:local
```

For local containerized PostgreSQL (if not using a local Windows PostgreSQL service; change `POSTGRES_PORT=5433` if port `5432` is already in use):

```bash
docker compose up -d
docker compose ps
docker compose logs -f postgres
docker compose stop
```

## CI Workflow Overview

[`.github/workflows/backend-ci.yml`](file:///c:/Users/user/Desktop/skiilskuul/.github/workflows/backend-ci.yml) (at repository root for GitHub Actions discovery) triggers on changes under `backend/**` or `.github/workflows/backend-ci.yml`, sets `working-directory: backend`, and runs:
1. Checkout & Node.js LTS setup from `.nvmrc` (with npm cache)
2. `npm ci`
3. `npm run prisma:generate`
4. `npm run prisma:validate` (uses a placeholder URL; no DB connection required)
5. `npm run typecheck`
6. `npm run lint`
7. `npm run format:check`
8. `npm run build`
9. `npm test`
10. `npx prisma migrate deploy` & `npm run test:e2e` against an isolated temporary `postgres:17-alpine` service (`skillskuul_test`)

## Production Database Migration Procedure

**Never** run `prisma migrate reset` or `prisma db push` in production. Migrations are **not** run automatically on container startup.

1. **Back up PostgreSQL first** (`pg_dump` or managed cloud snapshot) and verify backup integrity.
2. **Apply committed migrations explicitly** as a release step before rolling traffic to the new build using the dedicated `migrator` target (supplying `DATABASE_URL` from your secret manager/CI environment — never baked into an image):
   ```bash
   docker run --rm -e DATABASE_URL="$DATABASE_URL" skillskuul-backend-migrator:<tag>
   ```
   *(Or directly from a controlled release runner with Prisma CLI `6.19.3`: `npx prisma migrate deploy`.)*
3. **Verify status:**
   ```bash
   docker run --rm -e DATABASE_URL="$DATABASE_URL" skillskuul-backend-migrator:<tag> npx prisma migrate status
   ```
4. **If a migration fails:** Stop the rollout, inspect `prisma migrate status` and PostgreSQL logs, fix forward with a corrective migration (or restore from backup if required), and use `prisma migrate resolve` only after confirming database state matches.

## Testing & Quality Commands

| Command | Description |
| :--- | :--- |
| `npm ci` | Reproducible dependency install from `package-lock.json` |
| `npm run prisma:generate` | Generate Prisma Client |
| `npm run prisma:validate` | Validate `prisma/schema.prisma` |
| `npm run typecheck` | Strict TypeScript check (`tsc --noEmit`) |
| `npm run lint` | ESLint check |
| `npm run format:check` | Prettier formatting check |
| `npm run build` | Production NestJS build |
| `npm test` | Jest unit test suite |
| `npm run test:e2e` | Jest e2e integration tests against isolated `TEST_DATABASE_URL` (`*_test`) |

## Production Deployment Checklist

- [ ] `NODE_ENV=production`
- [ ] Secrets (`DATABASE_URL`, `JWT_ACCESS_SECRET` >= 32 chars) loaded from external secret manager
- [ ] `CORS_ORIGINS` set to exact HTTPS frontend origin(s) (no `*`)
- [ ] `SWAGGER_ENABLED` unset or `false`
- [ ] `COOKIE_SECURE` enforced `true` behind HTTPS/TLS termination
- [ ] Database backed up and `npx prisma migrate deploy` completed before traffic cutover
- [ ] Liveness probe configured on `/api/v1/health/live`, readiness probe on `/api/v1/health/ready`
- [ ] Rate limiter moved to Redis before scaling to multiple replicas
