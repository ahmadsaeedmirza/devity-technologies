"use client";

import { useMemo } from "react";
import { createDefaultAgreement } from "@/lib/admin/agreement-defaults";
import { agreementFilename } from "@/lib/admin/slugify";
import { AGREEMENT_STORAGE_KEY } from "@/lib/admin/storage";
import { AdminShell } from "@/components/admin/AdminShell";
import { DownloadPdfButton } from "@/components/admin/shared/DownloadPdfButton";
import { PdfPreview } from "@/components/admin/shared/PdfPreview";
import { useAutosave } from "@/components/admin/shared/useAutosave";
import { AgreementDocument } from "@/components/admin/agreement/AgreementDocument";
import { AgreementForm } from "@/components/admin/agreement/AgreementForm";

export function AgreementEditor() {
  const defaults = useMemo(() => createDefaultAgreement(), []);
  const { data, setData, hydrated, reset } = useAutosave(
    AGREEMENT_STORAGE_KEY,
    defaults
  );

  const doc = <AgreementDocument data={data} />;
  const revision = hydrated ? JSON.stringify(data) : "loading";

  return (
    <AdminShell>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Edit on the left. Preview updates live. Drafts autosave in this browser.
        </p>
        <DownloadPdfButton
          document={doc}
          filename={agreementFilename(data.clientName || data.buyerName)}
        />
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:pr-2">
          {hydrated ? (
            <AgreementForm data={data} onChange={setData} onReset={reset} />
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
