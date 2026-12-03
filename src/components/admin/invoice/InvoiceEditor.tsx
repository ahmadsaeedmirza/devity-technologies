"use client";

import { useMemo } from "react";
import { createDefaultInvoice } from "@/lib/admin/invoice-defaults";
import { invoiceFilename } from "@/lib/admin/slugify";
import { INVOICE_STORAGE_KEY } from "@/lib/admin/storage";
import { AdminShell } from "@/components/admin/AdminShell";
import { DownloadPdfButton } from "@/components/admin/shared/DownloadPdfButton";
import { PdfPreview } from "@/components/admin/shared/PdfPreview";
import { useAutosave } from "@/components/admin/shared/useAutosave";
import { InvoiceDocument } from "@/components/admin/invoice/InvoiceDocument";
import { InvoiceForm } from "@/components/admin/invoice/InvoiceForm";

export function InvoiceEditor() {
  const defaults = useMemo(() => createDefaultInvoice(), []);
  const { data, setData, hydrated, reset } = useAutosave(
    INVOICE_STORAGE_KEY,
    defaults
  );

  const doc = <InvoiceDocument data={data} />;
  const revision = hydrated ? JSON.stringify(data) : "loading";

  return (
    <AdminShell>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Edit on the left. Preview updates live. Drafts autosave in this browser.
        </p>
        <DownloadPdfButton
          document={doc}
          filename={invoiceFilename(data.billedToName)}
        />
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:pr-2">
          {hydrated ? (
            <InvoiceForm data={data} onChange={setData} onReset={reset} />
          ) : (
            <p className="text-sm text-muted-foreground">Loading draft…</p>
          )}
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          {hydrated ? (
            <PdfPreview document={doc} revision={revision} />
          ) : (
            <div className="flex min-h-[480px] items-center justify-center border border-border text-sm text-muted-foreground">
              Preparing preview…
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
