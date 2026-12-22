# SkillSkuul Backend — Security Reference

> **Status:** `CURRENT IMPLEMENTATION (Phases 1–8)`
> **Disclaimer:** This application has **not** undergone an external penetration test or formal security certification.

---

## 1. Authentication & Credential Protection

- **Password Hashing:** Official `argon2@0.45.3` using **Argon2id** (`memoryCost: 65536` KiB, `timeCost: 3`, `parallelism: 1`). Plaintext passwords are never stored, returned, or logged.
- **Timing Side-Channel Reduction:** `PasswordService.verifyDummy()` executes Argon2id work when a login email does not exist.
- **Account Status Enforcement:** Default `users.status` is **`PENDING`**. Only `ACTIVE` accounts may log in or refresh sessions; `PENDING`, `SUSPENDED`, and `DISABLED` accounts receive generic `401 Invalid credentials`.
- **Public Registration:** Disabled (`POST /api/v1/auth/register` returns `404`).

---

## 2. Token & Session Security

- **Access Token (JWT):**
  - Signed with `HS256` using `JWT_ACCESS_SECRET` (`>= 32` characters; required in production).
  - Short default TTL: `15m` (`JWT_ACCESS_EXPIRES_IN`).
  - Both `TokenService` and `JwtAccessStrategy` validate algorithm (`HS256`), `issuer`, `audience`, and `expiration`.
  - Delivered in JSON response body and sent via `Authorization: Bearer <token>` (Option A). Clients must keep access tokens in memory only — never `localStorage` or `sessionStorage`.
- **Refresh Token (Opaque):**
  - 64 cryptographically random bytes (`crypto.randomBytes(64).toString('base64url')`).
  - Stored in PostgreSQL **only as SHA-256 hex digest (`CHAR(64)`)**.
  - Empty or oversized (`> 256` chars) cookie values are rejected before hashing/DB lookup.
- **Atomic Rotation & Reuse Detection:**
  - Runs inside `prisma.$transaction()` with a conditional revoke (`WHERE id = session.id AND revoked_at IS NULL`).
  - Presenting an already-revoked token—or losing a concurrent refresh race—revokes **all active sessions sharing that `family_id`** and returns `401 Unauthorized`.
  - Transaction returns a sentinel instead of throwing inside `$transaction()` so reuse-detection revocations commit cleanly.
- **Session Revocation:**
  - `POST /api/v1/auth/logout` revokes the current refresh session.
  - `POST /api/v1/auth/logout-all` revokes all active sessions for the authenticated user.

---

## 3. HTTP, Cookie & CSRF Hardening

- **Cookie Attributes (`refresh_token`):** `httpOnly: true`, `sameSite: 'lax'`, `path: '/api/v1/auth'`, `secure: true` forced whenever `NODE_ENV=production` **or** `COOKIE_SAME_SITE=none`. Logout clears cookies using matching attributes.
- **CSRF Defense:** Layered defense combining `SameSite=Lax`, path scoping (`/api/v1/auth`), strict `CORS_ORIGINS` allowlist, and explicit `Origin` header validation (with `Referer` origin fallback when `Origin` is omitted) returning `403 Forbidden` on disallowed origins.
- **Cache Control:** `Cache-Control: no-store` and `Pragma: no-cache` set on `/auth/login`, `/auth/refresh`, `/auth/logout`, and `/auth/me`.
- **Security Headers:** `helmet()` enabled globally.
- **CORS:** Explicit allowlist from `CORS_ORIGINS`; wildcard `*` fails fast on startup in production.
- **Rate Limiting:** Global `ThrottlerGuard` (`THROTTLE_TTL_MS` / `THROTTLE_LIMIT`) with stricter overrides on `/auth/login` (`5/min`), `/auth/refresh` (`10/min`), `/auth/logout` (`10/min`), `/auth/logout-all` (`10/min`).
- **Body Size Limits:** Express `json` and `urlencoded` parsers enforce `BODY_LIMIT` (default `1mb`); oversized payloads return `413 Payload Too Large`.
- **Input Validation:** Global `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`).
- **Swagger Exposure:** Disabled by default in production (`SWAGGER_ENABLED=false`).

---

## 4. Logging, Secrets & Database Safety

- **Logging Redaction:** `HttpLoggingMiddleware` logs only `{ requestId, method, path, statusCode, durationMs }` (plus `aborted: true` if premature). Never logs request bodies, cookies, headers, passwords, or tokens. Sensitive query keys are redacted via `sanitizeUrlForLogging()`.
- **Error Responses:** `AllExceptionsFilter` never exposes stack traces or unexpected internal error messages.
- **Secret Management:** `.env` is git-ignored; `.env.example` and `.env.test.example` contain placeholders only. Production secrets (`DATABASE_URL`, `JWT_ACCESS_SECRET`) must be injected from an external secret manager.
- **Migration Safety:** Production migrations execute explicitly via the dedicated `migrator` Docker target (`npx prisma migrate deploy`) after a verified database backup. `prisma migrate reset` and `prisma db push` are never used in production.

---

## 5. Known Limitations & Deferred Work

- **In-memory rate limiting:** `@nestjs/throttler` state is per-process; adopt a Redis store before running multiple backend replicas.
- **Expired session pruning:** Add a scheduled job to remove expired/revoked rows from `refresh_sessions`.
- **Account provisioning / activation:** Moving accounts from `PENDING` → `ACTIVE` awaits approved business requirements.
- **Authorization / RBAC:** Business roles and permissions are intentionally deferred until discovery sign-off.
- **Dependency advisories:** `npm audit --omit=dev` previously flagged 4 transitive high advisories inside `prisma` CLI's `@prisma/config` subtree (`deepmerge-ts`, `effect`); review on next planned Prisma minor update.
