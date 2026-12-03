"use client";

import { useEffect, useState, type ReactElement } from "react";
import dynamic from "next/dynamic";
import type { DocumentProps } from "@react-pdf/renderer";
import { registerAdminFonts } from "@/lib/admin/fonts";

const PDFViewer = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  { ssr: false, loading: () => <PreviewSkeleton label="Loading preview…" /> }
);

type Props = {
  document: ReactElement<DocumentProps>;
  /** Remount viewer when this changes so preview stays in sync */
  revision: string;
};

function PreviewSkeleton({ label }: { label: string }) {
  return (
    <div className="flex h-full min-h-[480px] items-center justify-center rounded border border-border bg-muted/40 text-sm text-muted-foreground">
      {label}
    </div>
  );
}

export function PdfPreview({ document, revision }: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    registerAdminFonts();
    setReady(true);
  }, []);

  if (!ready) {
    return <PreviewSkeleton label="Loading preview…" />;
  }

  return (
    <div className="h-[min(80vh,920px)] min-h-[480px] overflow-hidden rounded border border-border bg-[#2a2a2a]">
      <PDFViewer
        key={revision}
        width="100%"
        height="100%"
        showToolbar={false}
        style={{ border: "none" }}
      >
        {document}
      </PDFViewer>
    </div>
  );
}
