"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  children: React.ReactNode;
  showNav?: boolean;
};

export function AdminShell({ children, showNav = true }: Props) {
  const pathname = usePathname() ?? "";
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function logout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {showNav ? (
        <header className="border-b border-border bg-background/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <div className="flex items-center gap-6">
              <Link href="/admin" className="font-display text-lg font-semibold tracking-tight">
                Devity Admin
              </Link>
              <nav className="hidden items-center gap-4 text-sm sm:flex">
                <NavLink href="/admin" active={pathname === "/admin"}>
                  Dashboard
                </NavLink>
                <NavLink
                  href="/admin/invoice"
                  active={pathname.startsWith("/admin/invoice")}
                >
                  Invoice
                </NavLink>
                <NavLink
                  href="/admin/agreement"
                  active={pathname.startsWith("/admin/agreement")}
                >
                  Agreement
                </NavLink>
              </nav>
            </div>
            <button
              type="button"
              onClick={logout}
              disabled={loggingOut}
              className="text-sm text-muted-foreground transition hover:text-foreground disabled:opacity-60"
            >
              {loggingOut ? "Signing out…" : "Sign out"}
            </button>
          </div>
        </header>
      ) : null}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={
        active
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground"
      }
    >
      {children}
    </Link>
  );
}
