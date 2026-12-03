# PDF generation (admin)

## Library

- **`@react-pdf/renderer`** runs in the **browser** (preview via `PDFViewer`, download via `pdf().toBlob()`).
- No Puppeteer / Playwright / headless Chrome — keeps VPS images small.

## Documents

| Component | Output |
| --- | --- |
| `src/components/admin/invoice/InvoiceDocument.tsx` | Invoice matching `/resources` cream + black table design |
| `src/components/admin/agreement/AgreementDocument.tsx` | Cover + flowing clause pages + signatures |

Shared visual tokens/fonts: `src/lib/admin/theme.ts` + `src/lib/admin/fonts.ts`.

## Fonts (self-hosted)

Served from `public/admin-assets/fonts/` (no Google Fonts network requests at runtime):

| Family | Use | Files |
| --- | --- | --- |
| **Poppins** | Body / table / clauses | Regular, Medium, SemiBold, Bold |
| **Archivo Expanded** | Heavy display titles (`INVOICE`, `CLIENT AGREEMENT`, section labels) | Bold (700), Black (900) |

**Chosen display face:** Archivo Expanded Black — closest practical match to the wide ultra-bold titles in the design PDFs (vs Syne ExtraBold).

Registered once on the client through `registerAdminFonts()`.

## Assets

- Logo: `public/admin-assets/devity-logo.png` (copied/processed from `/resources` for public + PDF use).
- `/resources` remains private design reference and must not be deleted/modified for this feature.

## Multi-page behaviour

- Invoice: logo + `INVOICE` header and table header repeat on overflow pages; black footer bar with site URL is fixed.
- Agreement: cover page is separate; clause pages repeat the logo (top-right) and black footer; clauses use `minPresenceAhead` / `wrap={false}` on tight blocks to avoid awkward splits; signatures stay together when possible.

## Typos corrected vs source PDF

- `Technlogies` → `Technologies`
- Signature label `dEVITY tECHNOLOGIES` → `DEVITY TECHNOLOGIES`
