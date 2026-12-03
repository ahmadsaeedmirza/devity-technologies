import { Suspense } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { LoginForm } from "@/components/admin/LoginForm";

export default function AdminLoginPage() {
  return (
    <AdminShell showNav={false}>
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center">
        <div className="mb-8 space-y-2 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Devity Technologies
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            Admin sign in
          </h1>
          <p className="text-sm text-muted-foreground">
            Private bill-maker access. Not indexed by search engines.
          </p>
        </div>
        <div className="border border-border bg-card/70 p-6 sm:p-8">
          <Suspense
            fallback={
              <p className="text-sm text-muted-foreground">Loading form…</p>
            }
          >
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </AdminShell>
  );
}
