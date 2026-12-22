# SkillSkuul Backend — Authentication Security Documentation (Phase 5)

> **Status:** `IMPLEMENTED & VERIFIED`
> **Companion Document:** [AUTHENTICATION_ARCHITECTURE.md](file:///c:/Users/user/Desktop/skiilskuul/backend/AUTHENTICATION_ARCHITECTURE.md)

---

## 1. Security Controls Implemented

| Control | Implementation Details |
| :--- | :--- |
| **Password Hashing** | **Argon2id** (`argon2@0.45.3`): `memoryCost: 65536` KiB, `timeCost: 3`, `parallelism: 1`. |
| **Timing Side-Channel Mitigation** | `PasswordService.verifyDummy()` executes Argon2id work when login email does not exist. |
| **JWT Verification** | `HS256` algorithm pinned, `issuer` (`JWT_ISSUER`), `audience` (`JWT_AUDIENCE`), and `expiration` strictly validated in both `TokenService` and `JwtAccessStrategy`. |
| **Refresh Token Storage** | 64-byte CSPRNG tokens (`base64url`); only SHA-256 hex digest (`CHAR(64)`) persisted in PostgreSQL. |
| **Rotation & Reuse Detection** | Atomic conditional revoke inside `prisma.$transaction()`; reusing a revoked token or racing concurrently revokes the entire `family_id`. |
| **Cookie Hardening** | `httpOnly: true`, `secure: true` (forced in production **and** whenever `COOKIE_SAME_SITE=none`), `sameSite: 'lax'`, `path: '/api/v1/auth'`. Logout clears cookies using identical attributes. |
| **Response Caching Protection** | `Cache-Control: no-store` and `Pragma: no-cache` headers set on `/auth/login`, `/auth/refresh`, `/auth/logout`, and `/auth/me`. |
| **Generic Error Messages** | Always returns `401 Unauthorized` (`"Invalid credentials"` / `"Unauthorized"`) for missing email, wrong password, `PENDING`/`SUSPENDED`/`DISABLED` accounts, or invalid tokens. |
| **Account Status Separation** | Default status is `PENDING`; login and token refresh require `ACTIVE` status. Account activation is intentionally not coupled to login. |
| **Sensitive Rate Limiting** | `@Throttle()` overrides: `5/min` on `/auth/login`, `10/min` on `/auth/refresh`, `/auth/logout`, `/auth/logout-all`. |
| **Secret Management** | `JWT_ACCESS_SECRET` (`>= 32` chars) required in production (`validateEnvironment()` fails fast); git-ignored `.env` only; `.env.example` holds placeholders only. |
| **Logging Hygiene** | `LoggingInterceptor` hooks `response.once('finish')` (with `close` fallback for aborted requests and listener cleanup) so logged `statusCode` always matches the final HTTP response. Never logs bodies, cookies, headers, passwords, or tokens; redacts sensitive query keys via `sanitizeUrlForLogging()`. |

---

## 2. CSRF Mitigation Strategy

Cookie-bearing endpoints (`POST /api/v1/auth/refresh` and `POST /api/v1/auth/logout`) are protected by layered defenses:
1. **`SameSite=Lax`** cookie attribute blocks cross-site browser `POST` cookie attachment.
2. **Path scoping** (`Path=/api/v1/auth`) ensures browsers never attach the refresh cookie to non-auth API endpoints.
3. **Strict `CORS_ORIGINS` allowlist** (wildcard `*` rejected in production).
4. **Explicit `Origin` validation** (with **`Referer` origin fallback** when `Origin` is omitted) rejects any request from a disallowed origin with `403 Forbidden`.

---

## 3. Known Limitations & Operational Notes

- **Account Provisioning:** Public registration is intentionally disabled (`404`). Provisioning/activation workflows (moving accounts from `PENDING` → `ACTIVE`) are deferred until business requirements are approved.
- **Expired Session Pruning:** Expired/revoked rows in `refresh_sessions` are indexed on `expires_at` and should be periodically pruned via a scheduled job in a future phase.
- **Distributed Rate Limiting:** `@nestjs/throttler` uses in-memory storage today; migrate to a Redis-backed store before horizontal scaling.

*Note:* Access tokens are sent via `Authorization: Bearer` (Option A), which browsers do not attach automatically, eliminating CSRF risk on regular authenticated API endpoints. Clients must keep access tokens in memory only—never in `localStorage` or `sessionStorage`.

---

## 3. Environment Variables

| Variable | Default | Notes |
| :--- | :--- | :--- |
| `JWT_ACCESS_SECRET` | *(required in prod)* | Minimum 32 chars; generate with CSPRNG (`crypto.randomBytes(48).toString('base64url')`). |
| `JWT_ACCESS_EXPIRES_IN` | `15m` | Short-lived access token TTL. |
| `JWT_ISSUER` | `skillskuul-api` | Validated on every JWT verify. |
| `JWT_AUDIENCE` | `skillskuul-client` | Validated on every JWT verify. |
| `REFRESH_TOKEN_TTL_DAYS` | `7` | Refresh session lifetime in days (`1–90`). |
| `REFRESH_COOKIE_NAME` | `refresh_token` | Name of the `HttpOnly` refresh cookie. |
| `COOKIE_SAME_SITE` | `lax` | `lax`, `strict`, or `none`. |
| `COOKIE_SECURE` | `false` (dev) / **`true` (prod forced)** | Always forced to `true` when `NODE_ENV=production`. |
