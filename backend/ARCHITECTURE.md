# SkillSkuul Backend — System Architecture

> **Status:** `CURRENT IMPLEMENTATION (Phases 1–8)`
> **Runtime:** Node.js `22` LTS (`>=22 <23`), NestJS `11`, TypeScript (`strict: true`), PostgreSQL, Prisma ORM `6.19.3`
> **Scope:** Generic backend infrastructure and authentication foundation only. Business-specific modules, roles, and domain tables are intentionally undefined.

---

## 1. Architectural Style

SkillSkuul Backend is a **modular monolith** exposing a versioned **REST API** under `/api/v1`.

```text
backend/src/
├── main.ts                       # Bootstrap, security headers, cookies, CORS, versioning, Swagger
├── app.module.ts                 # Root composition module, middleware & global APP_GUARD wiring
├── config/
│   └── env.validation.ts         # Fail-fast environment variable schema & helpers
├── common/
│   ├── dto/                      # Reusable PaginationQueryDto & ApiErrorEnvelopeDto
│   ├── filters/                  # AllExceptionsFilter (standardized error JSON)
│   ├── interceptors/             # ResponseTransformInterceptor (standardized success JSON)
│   ├── logging/                  # sanitizeUrlForLogging()
│   └── middleware/               # RequestIdMiddleware, HttpLoggingMiddleware
└── modules/
    ├── database/                 # Global DatabaseModule & PrismaService
    ├── health/                   # @Public() liveness, readiness, and combined health endpoints
    └── auth/                     # Generic identity login, refresh rotation, logout, /me
```

---

## 2. Request Lifecycle Pipeline

Every HTTP request flows through the following ordered pipeline:

```mermaid
flowchart TD
    Req["Incoming HTTP Request"]
    Sec["Helmet + cookieParser + json/urlencoded (BODY_LIMIT) + CORS"]
    ReqId["RequestIdMiddleware (x-request-id)"]
    Log["HttpLoggingMiddleware (res.once 'finish' / 'close')"]
    Throttle["ThrottlerGuard (APP_GUARD — global rate limit)"]
    Auth["JwtAuthGuard (APP_GUARD — deny-by-default; honors @Public())"]
    Pipe["ValidationPipe (whitelist, forbidNonWhitelisted, transform)"]
    Ctrl["Controller (thin HTTP adapter)"]
    Svc["Service (business rules, transactions, Prisma)"]
    RespInt["ResponseTransformInterceptor ({ success: true, data, timestamp })"]
    Filter["AllExceptionsFilter ({ success: false, error })"]
    Res["HTTP Response"]

    Req --> Sec --> ReqId --> Log --> Throttle --> Auth --> Pipe --> Ctrl --> Svc --> RespInt --> Res
    Throttle -.->|429| Filter --> Res
    Auth -.->|401| Filter --> Res
    Pipe -.->|400| Filter --> Res
    Ctrl -.->|4xx/5xx| Filter --> Res
    Sec -.->|413 / bad JSON 400| Filter --> Res
```

### Layer Responsibilities
- **Middleware:**
  - `RequestIdMiddleware`: Accepts caller `x-request-id` or generates a UUID, attaching it to `req.requestId` and echoing it in the response header.
  - `HttpLoggingMiddleware`: Logs `{ requestId, method, path, statusCode, durationMs }` as JSON on `res.once('finish')` (or `aborted: true` on premature `close`). Captures guard-level `401`, router-level `404`, and `5xx` responses with no duplicate logs.
- **Guards (`APP_GUARD`):**
  - `ThrottlerGuard`: Global rate limit (`THROTTLE_TTL_MS` / `THROTTLE_LIMIT`), with tighter `@Throttle()` overrides on `/auth/*`.
  - `JwtAuthGuard`: Global deny-by-default authentication guard using `JwtAccessStrategy` (`HS256`, `iss`, `aud`, `exp`). Bypassed only when `@Public()` is present.
- **Pipes:**
  - Global `ValidationPipe`: `whitelist: true`, `forbidNonWhitelisted: true`, `transform: true`, `stopAtFirstError: false`.
- **Interceptors:**
  - `ResponseTransformInterceptor`: Wraps successful handler return values in `{ success: true, data, timestamp }`.
- **Exception Filters:**
  - `AllExceptionsFilter`: Normalizes NestJS `HttpException`, validation errors, and Express `body-parser` errors (`413 Payload Too Large`, malformed JSON `400`) into `{ success: false, error }`, preserving `requestId` and never leaking stack traces or internal details.

---

## 3. Module Boundaries & Responsibilities

| Module | Exports | Responsibilities |
| :--- | :--- | :--- |
| `ConfigModule` (global) | `ConfigService` | Loads & validates environment variables via `validateEnvironment()`; fails fast in production. |
| `DatabaseModule` (global) | `PrismaService` | Extends `PrismaClient`, connects on `onModuleInit()`, disconnects on `onModuleDestroy()`, provides `checkConnection()` (`SELECT 1`). |
| `HealthModule` | — | `@Public()` routes: `GET /api/v1/health`, `/health/live`, `/health/ready`. |
| `AuthModule` | `AuthService`, `PasswordService`, `TokenService`, `JwtAuthGuard` | Generic credential auth, Argon2id hashing, HS256 JWT access tokens, opaque refresh-token rotation/reuse detection, `HttpOnly` cookie transport. No public registration endpoint. |

---

## 4. API Contract Summary (`/api/v1`)

Interactive OpenAPI 3.0 documentation is served at **`/api/docs`** (JSON at **`/api/docs-json`**) when `SWAGGER_ENABLED` is active (default `true` in dev/test, **`false` in production**).

| Method | Path | Auth | Rate Limit | Response Notes |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/health` | `@Public()` | Global | Returns `{ status: 'ok' \| 'degraded', service, uptimeSeconds, database }` |
| `GET` | `/api/v1/health/live` | `@Public()` | Global | Liveness probe (no DB query) |
| `GET` | `/api/v1/health/ready` | `@Public()` | Global | Readiness probe (`SELECT 1`); returns **`503`** when DB is disconnected |
| `POST` | `/api/v1/auth/login` | `@Public()` | 5 / min | Returns `{ accessToken, user }`, sets `HttpOnly` refresh cookie, `Cache-Control: no-store` |
| `POST` | `/api/v1/auth/refresh` | `@Public()` + Cookie + Origin/Referer check | 10 / min | Rotates refresh cookie, returns `{ accessToken }`, `Cache-Control: no-store` |
| `POST` | `/api/v1/auth/logout` | `@Public()` + Cookie + Origin/Referer check | 10 / min | Revokes current session, clears refresh cookie, `Cache-Control: no-store` |
| `POST` | `/api/v1/auth/logout-all` | `Bearer <JWT>` | 10 / min | Revokes all active sessions for current user, clears refresh cookie |
| `GET` | `/api/v1/auth/me` | `Bearer <JWT>` | Global | Returns `{ id, email, status }`, `Cache-Control: no-store` |

---

## 5. Representative Response Examples

### Health (`GET /api/v1/health` — `200 OK`)
```json
{
  "success": true,
  "data": {
    "status": "ok",
    "service": "skillskuul-backend",
    "uptimeSeconds": 2,
    "database": "connected"
  },
  "timestamp": "2026-12-21T06:09:18.531Z"
}
```

### Login (`POST /api/v1/auth/login` — `200 OK`)
Sets `Set-Cookie: refresh_token=<opaque>; Path=/api/v1/auth; HttpOnly; SameSite=Lax` (plus `Secure` in production) and `Cache-Control: no-store`.
```json
{
  "success": true,
  "data": {
    "accessToken": "<jwt>",
    "user": {
      "id": "8db4ef88-7b69-42f5-8b8d-fbd1c86da29a",
      "email": "user@example.com",
      "status": "ACTIVE"
    }
  },
  "timestamp": "2026-12-21T06:09:18.531Z"
}
```

### Refresh (`POST /api/v1/auth/refresh` — `200 OK`)
Rotates `refresh_token` cookie and sets `Cache-Control: no-store`.
```json
{
  "success": true,
  "data": {
    "accessToken": "<new-jwt>"
  },
  "timestamp": "2026-12-21T06:09:18.531Z"
}
```

### Unauthorized (`401 Unauthorized`)
```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Unauthorized",
    "details": null,
    "requestId": "2ff32712-1cc0-4f08-88a0-e282a1bf65ff",
    "timestamp": "2026-12-21T06:09:18.531Z"
  }
}
```

### Validation Failure (`400 Bad Request`)
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": ["property extraField should not exist"],
    "requestId": "2ff32712-1cc0-4f08-88a0-e282a1bf65ff",
    "timestamp": "2026-12-21T06:09:18.531Z"
  }
}
```

### Not Found (`404 Not Found`)
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Cannot GET /api/v1/does-not-exist",
    "details": null,
    "requestId": "644947c2-0173-46d6-b49f-6237816795b3",
    "timestamp": "2026-12-21T06:09:18.531Z"
  }
}
```

### Readiness Unavailable (`GET /api/v1/health/ready` — `503 Service Unavailable`)
```json
{
  "success": false,
  "error": {
    "code": "SERVICE_UNAVAILABLE",
    "message": "Database unavailable",
    "details": null,
    "requestId": "644947c2-0173-46d6-b49f-6237816795b3",
    "timestamp": "2026-12-21T06:09:18.531Z"
  }
}
```

---

## 6. Testing, CI & Deployment Architecture

- **Unit tests (`npm test`):** `src/**/*.spec.ts` (12 suites, 47 tests — mocked DB/dependencies).
- **Integration tests (`npm run test:e2e`):** `test/**/*.e2e-spec.ts` (2 suites, 13 tests — real NestJS app + isolated `skillskuul_test` PostgreSQL DB guarded by `test/utils/test-db-guard.ts`, sequential `--runInBand`).
- **Docker (`backend/Dockerfile`):** Multi-stage `node:22-alpine` with separate `migrator` target (retains pinned `prisma@6.19.3` for explicit `prisma migrate deploy`) and lean non-root `runner` target (no devDependencies, no auto-migrations on startup).
- **CI (`.github/workflows/backend-ci.yml`):** Triggers on `backend/**` and workflow changes; runs `npm ci`, `prisma generate`, `prisma validate`, `typecheck`, `lint`, `format:check`, `build`, `npm test`, `prisma migrate deploy`, and `npm run test:e2e` against an isolated temporary `postgres:17-alpine` service container.
