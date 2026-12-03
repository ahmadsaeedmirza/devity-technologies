/** Lowercase slug for PDF filenames; empty → "client". */
export function slugifyClientName(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");

  return slug || "client";
}

export function invoiceFilename(billedToName: string): string {
  return `${slugifyClientName(billedToName)}-invoice.pdf`;
}

export function agreementFilename(clientName: string): string {
  return `${slugifyClientName(clientName)}-agreement.pdf`;
}
