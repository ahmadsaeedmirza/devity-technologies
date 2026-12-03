# Environment variables

Never commit real secrets. Prefer a local `.env.local` (gitignored) and host-specific secrets on Vercel/VPS.

| Name | Required for | Description |
| --- | --- | --- |
| `SITE_URL` | Sitemap/robots absolute URLs | e.g. `https://www.devitytechnologies.com` |
| `VITE_SITE_URL` | Optional legacy fallback | Same role as `SITE_URL` |
| `NEXT_PUBLIC_SITE_URL` | Optional client SEO | Exposed to the browser if set |
| `RESEND_API_KEY` | Contact form | Resend API key for `/api/send` |
| `CONTACT_TO_EMAIL` | Contact form | Destination inbox |
| `CONTACT_FROM_EMAIL` | Contact form | From header |
| `ADMIN_EMAIL` | Admin login | Single allowed admin email |
| `ADMIN_PASSWORD_HASH` | Admin login | bcrypt hash of the password. Escape `$` as `\$` in `.env` files so dotenv does not expand the hash (e.g. `$2b$12$...` → `\$2b\$12\$...`). |
| `AUTH_SECRET` | Admin sessions | JWT signing secret (long random string) |

Template file: `.env.example` at the repo root.

Note: `.gitignore` currently matches `.env*`. If `.env.example` is not picked up by git, force-add it once (`git add -f .env.example`) or adjust ignore rules intentionally.
