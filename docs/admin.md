# Admin bill-maker

Private tool at `/admin/*` for generating Devity invoices and client agreements as downloadable A4 PDFs.

## Pages

| Path | Purpose |
| --- | --- |
| `/admin/login` | Email + password form |
| `/admin` | Dashboard cards → Invoice / Agreement |
| `/admin/invoice` | Split editor: form left, live A4 preview right |
| `/admin/agreement` | Same split layout for client agreements |

## Behaviour

- No server-side bill history or database.
- Form drafts autosave to `localStorage` (`devity-admin-invoice-draft`, `devity-admin-agreement-draft`).
- **Reset** clears the draft and restores defaults.
- Download filenames: `<slugified-client-name>-invoice.pdf` / `-agreement.pdf` (fallback `client`).
- Preview and download use the same `@react-pdf/renderer` document tree so they match.

## SEO / discovery

- Admin layout metadata: `noindex, nofollow`.
- `robots.ts` disallows `/admin`.
- Sitemap excludes `/admin` (allowlisted public routes only).

## Related docs

- [auth.md](./auth.md)
- [pdf-generation.md](./pdf-generation.md)
- [env.md](./env.md)
- [architecture.md](./architecture.md)
