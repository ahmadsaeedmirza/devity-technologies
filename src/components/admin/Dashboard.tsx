"use client";

import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";

export function Dashboard() {
  return (
    <AdminShell>
      <div className="mb-8 space-y-2">
        <h1 className="font-display text-3xl font-semibold tracking-tight">
          Bill maker
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Create invoices and client agreements as downloadable PDFs. Nothing is
          stored on the server — drafts stay in your browser until you download.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Link
          href="/admin/invoice"
          className="group border border-border bg-card/70 p-8 transition hover:border-teal"
        >
          <h2 className="font-display text-xl font-semibold tracking-tight group-hover:text-teal">
            New Invoice
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Match the Devity invoice layout, edit line items, download A4 PDF.
          </p>
        </Link>
        <Link
          href="/admin/agreement"
          className="group border border-border bg-card/70 p-8 transition hover:border-teal"
        >
          <h2 className="font-display text-xl font-semibold tracking-tight group-hover:text-teal">
            New Client Agreement
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Cover page plus editable clauses, signatures, and payment schedule.
          </p>
        </Link>
      </div>
    </AdminShell>
  );
}
