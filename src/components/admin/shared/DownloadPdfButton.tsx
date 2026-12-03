"use client";

import { useState, type ReactElement } from "react";
import { pdf, type DocumentProps } from "@react-pdf/renderer";
import { registerAdminFonts } from "@/lib/admin/fonts";

type Props = {
  document: ReactElement<DocumentProps>;
  filename: string;
  className?: string;
};

export function DownloadPdfButton({ document, filename, className }: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDownload() {
    setBusy(true);
    setError(null);
    try {
      registerAdminFonts();
      const blob = await pdf(document).toBlob();
      const url = URL.createObjectURL(blob);
      const anchor = window.document.createElement("a");
      anchor.href = url;
      anchor.download = filename;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "PDF download failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleDownload}
        disabled={busy}
        className={
          className ??
          "inline-flex items-center justify-center bg-teal px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        }
      >
        {busy ? "Generating PDF…" : "Download PDF"}
      </button>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
