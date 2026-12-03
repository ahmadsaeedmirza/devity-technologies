# Architecture — Devity Technologies site

This document describes the project as it exists now, for planning VPS hosting (Nginx + PM2 or Docker) as well as the current Vercel deployment.

## Tech stack and versions

| Piece | Version / notes |
| --- | --- |
| Node.js | **20.9+** required by Next.js 16 (dev machine verified on Node 20.19.x) |
| Package manager | **npm** (`package-lock.json`) |
| Next.js | **16.2.9** (App Router; Turbopack default for `next dev` / `next build`) |
| React | **19.2.4** |
| TypeScript | **5.x** |
| Styling | Tailwind CSS **4** + existing cream/teal design tokens |
| Content | MDX blog/tools under `content/` via `gray-matter` + `next-mdx-remote` |
| Email | Resend (`/api/send`) |
| Admin PDFs | `@react-pdf/renderer` (client-side A4 vector PDFs) |
| Admin auth | `jose` (JWT cookie) + `bcryptjs` (password verify) |

## Folder structure

```
devity-next/
├── content/                 # Blog + tools MDX (public marketing content)
├── docs/                    # Project documentation (this folder)
├── public/                  # Static assets served as-is
│   ├── images/              # Blog/marketing images
│   └── admin-assets/        # Admin-only logo + self-hosted PDF fonts
├── resources/               # Design references (NOT publicly served)
├── src/
│   ├── app/                 # Next.js App Router routes
│   │   ├── admin/           # Private bill-maker UI
│   │   ├── api/             # Route Handlers (contact + admin auth)
│   │   ├── *.tsx pages      # Public marketing pages
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── admin/           # Admin UI + react-pdf documents
│   │   ├── devity/          # Public site sections
│   │   └── ui/              # Shared UI primitives
│   ├── lib/admin/           # Auth, defaults, fonts/theme, storage helpers
│   ├── pages/               # Client page compositions used by app routes
│   ├── proxy.ts             # Next.js 16 request proxy (auth gate for /admin)
│   └── shims/               # Compatibility shims (e.g. react-router → next/link)
├── next.config.ts
├── package.json
└── vercel.json              # framework: nextjs
```

## Routes

### Public (marketing)

| Route | Rendering | Notes |
| --- | --- | --- |
| `/`, `/about`, `/contact`, `/process`, `/work`, `/services/*`, `/tools`, `/tools/[slug]`, `/resources`, `/resources/[slug]`, `/free-technical-audit` | App Router pages (mostly static/SSR as Next decides; MDX content read at build/request) | Existing public site |
| `/sitemap.xml` | Dynamic via `src/app/sitemap.ts` | **Does not include `/admin`** |
| `/robots.txt` | Dynamic via `src/app/robots.ts` | Disallows `/admin` |
| `/llms.txt` | Route Handler | AI crawler hints |
| `/api/send` | Route Handler (Node) | Contact form → Resend |

### Admin (private bill-maker)

| Route | Rendering | Notes |
| --- | --- | --- |
| `/admin/login` | Client form + server metadata | Public within `/admin` (no session required) |
| `/admin` | Client dashboard | Auth required |
| `/admin/invoice` | Client editor + PDF preview | Auth required; no DB |
| `/admin/agreement` | Client editor + PDF preview | Auth required; no DB |
| `/api/admin/login` | Route Handler (Node) | Issues httpOnly JWT cookie |
| `/api/admin/logout` | Route Handler | Clears cookie |

All `/admin/*` pages set `robots: noindex, nofollow` via `src/app/admin/layout.tsx`.

### Auth gate

Next.js 16 renamed **middleware → proxy**. Protection lives in `src/proxy.ts` with matcher `/admin` and `/admin/:path*`. Unauthenticated users are redirected to `/admin/login`.

## Database / backend services

**No database.** The app is effectively **stateless** for the admin tool:

- Invoice/agreement drafts persist only in **browser `localStorage`**.
- PDFs are generated **entirely in the browser** with `@react-pdf/renderer` and downloaded locally.
- The only server state for admin is a signed JWT session cookie.

Contact form depends on **Resend** (external API). Analytics is client-side GA4 (measurement ID currently hardcoded in `ga4-tracker.tsx`).

## Environment variables (names only)

| Name | Purpose |
| --- | --- |
| `SITE_URL` | Absolute site origin for sitemap/robots |
| `VITE_SITE_URL` | Legacy fallback for site origin |
| `NEXT_PUBLIC_SITE_URL` | Client SEO base URL fallback |
| `RESEND_API_KEY` | Contact form email sending |
| `CONTACT_TO_EMAIL` | Contact inbox override |
| `CONTACT_FROM_EMAIL` | From address for Resend |
| `ADMIN_EMAIL` | Single admin login email |
| `ADMIN_PASSWORD_HASH` | bcrypt hash of admin password (never the raw password) |
| `AUTH_SECRET` | HMAC secret for signing admin JWTs |

See also `docs/env.md` and `.env.example`.

Generate a password hash:

```bash
node -e "console.log(require('bcryptjs').hashSync('your-password', 12))"
```

When placing the hash in a `.env` file, escape `$` as `\$` (dotenv variable expansion would otherwise corrupt bcrypt hashes).

## Build and start

```bash
npm ci
npm run build
npm run start
```

| Item | Value |
| --- | --- |
| Default port | **3000** (`next start`) |
| Dev | `npm run dev` |
| Lint | `npm run lint` |

Build-time requirements:

- Node 20.9+
- Env vars for contact/admin are **not** required to compile; missing admin env fails at login time; missing Resend fails only on contact submit.
- Fonts/logo under `public/admin-assets/` must be present for PDF preview/download.

## External services & Vercel-specific notes

| Dependency | Vercel today | VPS notes |
| --- | --- | --- |
| Vercel hosting | `vercel.json` sets framework nextjs | Replace with Node process behind Nginx |
| Resend | Contact API | Keep; needs outbound HTTPS |
| GA4 | Client-side | Works anywhere |
| Next Image Optimization | Available if used | On VPS either keep Next image optimizer or serve static files |
| Edge / Proxy | `src/proxy.ts` runs as Next proxy | Works with `next start`; ensure `AUTH_SECRET` is set |
| ISR / Edge configs | Not required for admin PDFs | Marketing MDX may use default caching |
| In-memory login rate limit | Per-instance Map | Resets on restart; behind multiple Node workers each has its own counter |

Nothing in the admin PDF path depends on Puppeteer, Chrome, or Vercel Edge-only APIs.

## Static assets, fonts, size notes

- Design sources in `/resources` (PDF references + logo). **Not** copied to the public web root except the processed logo under `public/admin-assets/`.
- Self-hosted fonts (no Google Fonts at runtime):
  - Poppins Regular/Medium/SemiBold/Bold
  - **Archivo Expanded** Bold + Black (display headings; closest match to the heavy extended titles in the designs)
- Typical sizes: Poppins ~150KB each TTF; Archivo Expanded ~110KB each; logo PNG ~trimmed RGBA.
- Client PDF bundle increases JS weight for `/admin/*` only (dynamic client components).

## Running behind Nginx + PM2

1. Build on the server or in CI; deploy `.next`, `public`, `package.json`, `node_modules` (or `npm ci --omit=dev` after build artifacts are present).
2. Set env vars (`SITE_URL`, Resend, `ADMIN_*`, `AUTH_SECRET`).
3. PM2 example: `pm2 start npm --name devity -- start` (or `node_modules/.bin/next start -p 3000`).
4. Nginx reverse-proxy `https://domain` → `http://127.0.0.1:3000` with WebSocket headers if needed.
5. Terminate TLS at Nginx; set `secure` cookies via `NODE_ENV=production`.
6. Ensure `/admin` is not linked publicly; robots already disallows it.

## Docker sketch

```dockerfile
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
EXPOSE 3000
CMD ["npm", "run", "start"]
```

Pass secrets at runtime (`-e AUTH_SECRET=...`), not at image build, for admin auth.

## Stateless confirmation

For hosting capacity planning: **yes, the admin bill-maker is stateless**. You do not need Postgres/Redis/S3 for invoices or agreements today. Adding bill history later would be a new persistence layer.
