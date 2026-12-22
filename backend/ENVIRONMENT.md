# SkillSkuul Backend — Environment Variable Reference

> Synchronized with [`src/config/env.validation.ts`](file:///c:/Users/user/Desktop/skiilskuul/backend/src/config/env.validation.ts), [`.env.example`](file:///c:/Users/user/Desktop/skiilskuul/backend/.env.example), and [`.env.test.example`](file:///c:/Users/user/Desktop/skiilskuul/backend/.env.test.example).
> **Never commit real secrets or `.env` files.**

| Variable | Type / Allowed Values | Required | Default | Dev vs. Production Behavior | Example Placeholder |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NODE_ENV` | `development` \| `production` \| `test` | Optional | `development` | Enables fail-fast production checks when set to `production` | `development` |
| `PORT` | Integer (`1–65535`) | Optional | `4000` | HTTP port bound by NestJS | `4000` |
| `API_PREFIX` | String | Optional | `api` | Global URI prefix (combined with version `v1` → `/api/v1`) | `api` |
| `LOG_LEVEL` | `error` \| `warn` \| `log` \| `debug` \| `verbose` | Optional | `log` | Controls NestJS logger verbosity hierarchy | `log` |
| `CORS_ORIGINS` | Comma-separated origins | **Prod: no `*`** | `http://localhost:3000` | Wildcard `*` fails fast in production | `http://localhost:3000` |
| `BODY_LIMIT` | Size string | Optional | `1mb` | Max JSON and URL-encoded body size (`413` if exceeded) | `1mb` |
| `THROTTLE_TTL_MS` | Integer (`>= 1000`) | Optional | `60000` | Global rate-limit window in ms | `60000` |
| `THROTTLE_LIMIT` | Integer (`>= 1`) | Optional | `100` | Max requests per IP per window (auth routes override tighter) | `100` |
| `SWAGGER_ENABLED` | Boolean (`true`/`false`) | Optional | `true` (dev/test), `false` (prod) | Controls `/api/docs` and `/api/docs-json` | `true` |
| `DATABASE_URL` | PostgreSQL URI | **Required in prod** | *(unset)* | Optional in local dev scaffold; required in production & Prisma CLI | `postgresql://<USER>:<PASSWORD>@localhost:5432/skillskuul?schema=public` |
| `JWT_ACCESS_SECRET` | String (`>= 32` chars) | **Required in prod** | *(unset)* | Fail-fast in production; required by `TokenService`/`JwtAccessStrategy` | `<generate-with-csprng>` |
| `JWT_ACCESS_EXPIRES_IN` | Duration string | Optional | `15m` | Short-lived HS256 access JWT TTL | `15m` |
| `JWT_ISSUER` | String | Optional | `skillskuul-api` | Enforced on sign and verify (`iss`) | `skillskuul-api` |
| `JWT_AUDIENCE` | String | Optional | `skillskuul-client` | Enforced on sign and verify (`aud`) | `skillskuul-client` |
| `REFRESH_TOKEN_TTL_DAYS` | Integer (`1–90`) | Optional | `7` | Refresh session expiry and cookie `maxAge` | `7` |
| `REFRESH_COOKIE_NAME` | String | Optional | `refresh_token` | Name of `HttpOnly` refresh cookie | `refresh_token` |
| `COOKIE_SAME_SITE` | `lax` \| `strict` \| `none` | Optional | `lax` | Setting `none` automatically forces `COOKIE_SECURE=true` | `lax` |
| `COOKIE_SECURE` | Boolean (`true`/`false`) | Optional | `false` (dev) / `true` (prod) | Always forced `true` when `NODE_ENV=production` | `false` |
| `POSTGRES_DB` | String | Docker Compose only | `skillskuul` | Container database name | `skillskuul` |
| `POSTGRES_USER` | String | Docker Compose only | `postgres` | Container database user | `postgres` |
| `POSTGRES_PASSWORD` | String | Docker Compose only | *(must be set)* | Required by `docker-compose.yml` | `change_me_local_dev_only` |
| `POSTGRES_PORT` | Integer | Docker Compose only | `5432` | Loopback-only host port (`127.0.0.1`) | `5432` |
| `TEST_DATABASE_URL` | PostgreSQL URI (`*_test`) | **Required for e2e** | *(unset)* | Must end in `_test` and differ from `DATABASE_URL` | `postgresql://<USER>:<PASSWORD>@localhost:5432/skillskuul_test?schema=public` |
