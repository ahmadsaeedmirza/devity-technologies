# Admin authentication

## Model

Single admin account. Credentials come **only** from environment variables — never hardcoded, never shipped to the client.

| Env var | Role |
| --- | --- |
| `ADMIN_EMAIL` | Expected login email (compared case-insensitively) |
| `ADMIN_PASSWORD_HASH` | bcrypt hash verified with `bcryptjs` |
| `AUTH_SECRET` | Secret for signing/verifying JWTs (`jose`) |

## Session

1. `POST /api/admin/login` validates credentials.
2. On success, sets cookie `devity_admin_session`:
   - httpOnly
   - `sameSite=lax`
   - `secure` in production
   - path `/`
   - max-age **7 days**
3. `POST /api/admin/logout` clears the cookie.
4. `src/proxy.ts` (Next.js 16 proxy; formerly middleware) guards every `/admin/*` route except `/admin/login`.

## Rate limiting

In-memory limiter on login: **8 attempts / 15 minutes / IP** (best-effort; resets on process restart; per-instance on multi-worker hosts).

## Generating a password hash

```bash
node -e "console.log(require('bcryptjs').hashSync('your-password', 12))"
```

Put the output in `ADMIN_PASSWORD_HASH`. In `.env` / `.env.local` files, escape each `$` as `\$` so dotenv does not treat the bcrypt hash as variable interpolation.
