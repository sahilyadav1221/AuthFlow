# AuthFlow – Interviewer / Tester Evaluation Guide

This guide is written for a reviewer who wants to quickly verify API design, DB schema, security, RBAC behavior, and frontend integration.

## 0) Prerequisites

- Node.js + npm
- MySQL running locally

## 1) Setup (DB + env)

### 1.1 Create DB and tables

1. Create the database:

```sql
CREATE DATABASE IF NOT EXISTS authflow;
```

2. Run schema from [sql/schema.sql](../sql/schema.sql)

PowerShell (if `mysql` CLI is available):

```powershell
mysql -u root -p authflow < .\sql\schema.sql
```

### 1.2 Configure environment

Create `.env` from `.env.example` and set:

- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- `JWT_SECRET`
- `CLIENT_ORIGIN=http://localhost:3000`

## 2) Run services

### 2.1 Start backend

From repo root:

```powershell
npm install
npm run dev
```

Expected:
- API: `http://localhost:4000/api/v1`
- Swagger: `http://localhost:4000/api-docs`

### 2.2 Start frontend

```powershell
cd client
npm install
npm start
```

Expected:
- UI: `http://localhost:3000`

## 3) API design checks

### 3.1 Versioning

- All endpoints are under `/api/v1/*`.

### 3.2 Status codes

Expected patterns:
- `201` on successful registration and task creation
- `400` for validation errors
- `401` when no JWT/cookie is present
- `403` for RBAC or ownership denial
- `404` for missing task

## 4) Swagger / OpenAPI checks

Open `http://localhost:4000/api-docs`:

- Auth endpoints documented
- Tasks endpoints documented
- `bearerAuth` security scheme exists

Note: Auth is also supported via HttpOnly cookie (`accessToken`) set on login.

## 5) Security checks

### 5.1 Password hashing

In DB, verify `users.password` is a bcrypt hash (not plaintext).

### 5.2 JWT handling

- Login returns a token in JSON response.
- Login sets an HttpOnly cookie `accessToken`.

### 5.3 Registration security

Registration always creates `USER` accounts (no self-admin).

## 6) RBAC & ownership checks (must-pass)

### 6.1 Create two users

Register two accounts:

```powershell
curl -X POST http://localhost:4000/api/v1/auth/register -H "Content-Type: application/json" -d "{\"email\":\"user1@example.com\",\"password\":\"StrongPass123!\"}"
curl -X POST http://localhost:4000/api/v1/auth/register -H "Content-Type: application/json" -d "{\"email\":\"user2@example.com\",\"password\":\"StrongPass123!\"}"
```

### 6.2 Promote an admin (DB step)

```sql
UPDATE users SET role='ADMIN' WHERE email='user1@example.com';
```

### 6.3 Verify USER can only access own tasks

Steps:
1. Login as `user2@example.com` in the UI.
2. Create a task.
3. Login as `user1@example.com` (ADMIN) and confirm you can see all tasks.
4. Login back as `user2@example.com` and confirm you only see your tasks.

### 6.4 Verify DELETE is ADMIN-only

1. Login as USER (`user2@example.com`).
2. Try clicking delete.
   - Expected: error message (403).
3. Login as ADMIN (`user1@example.com`).
4. Delete a task.
   - Expected: success.

## 7) Frontend integration checks

In UI:
- Register shows success message
- Login shows success message and unlocks dashboard
- CRUD operations reflect backend state
- Errors show message from backend (`error` field)

## 8) DB schema review (scalability basics)

Verify:
- `users.email` is unique
- `tasks.user_id` has FK to `users.id` (`ON DELETE CASCADE`)
- Index exists: `idx_tasks_user`

## 9) Optional reviewer notes (scalability)

- Stateless API + JWT allows horizontal scaling behind a load balancer
- DB indexes support query performance for task listing
- Next steps: refresh tokens, rate limiting, structured logging, Redis caching for hot reads, Docker
