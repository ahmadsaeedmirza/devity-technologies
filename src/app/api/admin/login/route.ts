import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import {
  ADMIN_SESSION_COOKIE,
  sessionCookieOptions,
  signAdminSession,
} from "@/lib/admin/auth";
import { checkRateLimit } from "@/lib/admin/rate-limit";

export const runtime = "nodejs";

type LoginBody = {
  email?: string;
  password?: string;
};

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  const adminEmail = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  const passwordHash = (process.env.ADMIN_PASSWORD_HASH ?? "").trim();
  const authSecret = (process.env.AUTH_SECRET ?? "").trim();

  if (!adminEmail || !passwordHash || !authSecret) {
    return NextResponse.json(
      { ok: false, error: "Admin auth is not configured on the server." },
      { status: 500 }
    );
  }

  const limited = checkRateLimit(`admin-login:${clientKey(request)}`, 8, 15 * 60 * 1000);
  if (!limited.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many login attempts. Try again in ${limited.retryAfterSec}s.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfterSec) },
      }
    );
  }

  let body: LoginBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const email = String(body.email ?? "")
    .trim()
    .toLowerCase();
  const password = String(body.password ?? "");

  if (!email || !password) {
    return NextResponse.json(
      { ok: false, error: "Email and password are required." },
      { status: 400 }
    );
  }

  const emailOk = email === adminEmail;
  const passwordOk = await bcrypt.compare(password, passwordHash);

  // Constant-ish failure message; still compare both when possible.
  if (!emailOk || !passwordOk) {
    return NextResponse.json(
      { ok: false, error: "Invalid email or password." },
      { status: 401 }
    );
  }

  try {
    const token = await signAdminSession(adminEmail);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(
      ADMIN_SESSION_COOKIE,
      token,
      sessionCookieOptions()
    );
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not create session." },
      { status: 500 }
    );
  }
}
