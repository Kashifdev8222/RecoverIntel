import { NextResponse } from "next/server";
import { createAuthClient, isAdmin } from "@/lib/supabase/server";

const ACCESS_COOKIE = "ri_access";
const REFRESH_COOKIE = "ri_refresh";
const ACCESS_MAX_AGE = 60 * 60; // 1 hour (Supabase access-token lifetime)
const REFRESH_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export async function POST(request: Request) {
  let body: { email?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json(
      { ok: false, error: "Email and password are required." },
      { status: 400 }
    );
  }

  const client = createAuthClient();
  const { data, error } = await client.auth.signInWithPassword({ email, password });

  if (error || !data.session || !data.user) {
    return NextResponse.json(
      { ok: false, error: "Invalid credentials." },
      { status: 401 }
    );
  }

  if (!isAdmin(data.user.app_metadata)) {
    return NextResponse.json(
      { ok: false, error: "This account does not have admin access." },
      { status: 403 }
    );
  }

  const response = NextResponse.json({ ok: true });
  const secure = process.env.NODE_ENV === "production";
  response.cookies.set(ACCESS_COOKIE, data.session.access_token, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_MAX_AGE,
  });
  response.cookies.set(REFRESH_COOKIE, data.session.refresh_token, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_MAX_AGE,
  });
  return response;
}
