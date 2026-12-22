# SkillSkuul Backend — Authentication Architecture (Phase 5)

> **Status:** `IMPLEMENTED & VERIFIED`
> **Companion Document:** [AUTHENTICATION_SECURITY.md](file:///c:/Users/user/Desktop/skiilskuul/backend/AUTHENTICATION_SECURITY.md)

---

## 1. Approved Architecture Decisions

| Decision | Implemented Choice |
| :--- | :--- |
| **Access Token Transport** | Option A — short-lived JWT (`15m`, `HS256`) returned in JSON body and sent via `Authorization: Bearer <token>`. |
| **Refresh Token Transport** | 64-byte opaque random token in `HttpOnly; SameSite=Lax; Path=/api/v1/auth` cookie (`Secure=true` in production, `false` allowed only for local HTTP dev). |
| **Public Registration** | **Disabled** — no `POST /api/v1/auth/register` endpoint exists until registration/provisioning policies are approved. |
| **Authentication Guard** | Global deny-by-default `JwtAuthGuard` registered via `APP_GUARD`; open endpoints must explicitly use `@Public()`. |
| **Password Hashing** | Official **`argon2@0.45.3`** using **Argon2id** (`memoryCost: 65536` KiB, `timeCost: 3`, `parallelism: 1`). Verified natively on Windows + Node `v26.13.0`. |
| **Initial Account Status** | **`PENDING`** default on `users.status`; only `ACTIVE` accounts may authenticate or refresh sessions. |
| **Business Roles / Profiles** | Intentionally omitted — authentication remains strictly independent of future business roles and domain tables. |

---

## 2. Implemented Prisma Identity Schema

Migration: `20261221054426_add_auth_identity_foundation` (non-destructive; applied to `skillskuul`).

- `account_status` enum: `PENDING`, `ACTIVE`, `SUSPENDED`, `DISABLED`
- `users`: `id` (UUID PK), `email` (unique, normalized lowercase), `password_hash` (Argon2id), `status` (default `PENDING`), `created_at`, `updated_at`
- `refresh_sessions`: `id` (UUID PK), `user_id` (FK → `users.id` `ON DELETE CASCADE`), `family_id` (UUID), `token_hash` (unique `CHAR(64)` SHA-256 hex), `expires_at`, `revoked_at`, `user_agent`, `ip_address`, `created_at`
- Indexes: `refresh_sessions(user_id)`, `refresh_sessions(family_id)`, `refresh_sessions(expires_at)`

---

## 3. Implemented Endpoints (`/api/v1/auth`)

| Method | Path | Guard | Rate Limit | Description |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | `@Public()` | 5 / min | Verify credentials (`ACTIVE` accounts only), issue access JWT + refresh cookie. |
| `POST` | `/api/v1/auth/refresh` | `@Public()` + cookie + `Origin` check | 10 / min | Atomically rotate refresh cookie, enforce reuse detection, issue new access JWT. |
| `POST` | `/api/v1/auth/logout` | `@Public()` + cookie + `Origin` check | 10 / min | Revoke current refresh session & clear cookie with matching attributes. |
| `POST` | `/api/v1/auth/logout-all` | `JwtAuthGuard` | 10 / min | Revoke all active refresh sessions for the authenticated user. |
| `GET` | `/api/v1/auth/me` | `JwtAuthGuard` | Global default | Return `{ id, email, status }` for the authenticated user. |

`GET /api/v1/health` is explicitly decorated with `@Public()`. Swagger UI documents Bearer authentication via `.addBearerAuth()` without bypassing `JwtAuthGuard`.

---

## 4. Atomic Refresh Rotation & Reuse Detection

Implemented in `AuthService.refresh()` inside `prisma.$transaction()`:
1. Look up session by SHA-256 `tokenHash`.
2. If already revoked (`revokedAt !== null`), revoke **all active sessions in `familyId`** and return `{ rotated: false }` so the transaction **commits** the revocation before throwing `401 Unauthorized`.
3. If expired or user is not `ACTIVE`, revoke the session and return `{ rotated: false }`.
4. Execute conditional atomic update (`WHERE id = session.id AND revoked_at IS NULL`). If `count !== 1` (concurrent refresh race), revoke the entire `familyId` and return `{ rotated: false }`.
5. Insert the new session row with the same `familyId` and return the fresh access + refresh tokens.
