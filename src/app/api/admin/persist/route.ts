import { NextRequest, NextResponse } from "next/server";
import { createAuthClient, isAdmin } from "@/lib/supabase/server";

const ACCESS_COOKIE = "ri_access";
const REFRESH_COOKIE = "ri_refresh";
const ACCESS_MAX_AGE = 60 * 60;
const REFRESH_MAX_AGE = 60 * 60 * 24 * 30;

/**
 * Persists refreshed session tokens back into cookies after the access token
 * expired and the dashboard layout refreshed the session.
 */
export async function GET(request: NextRequest) {
  const access = request.nextUrl.searchParams.get("access");
  const refresh = request.nextUrl.searchParams.get("refresh");
  const next = request.nextUrl.searchParams.get("next") ?? "/admin/overview";

  const target = next.startsWith("/admin/") ? next : "/admin/overview";

  if (!access || !refresh) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const client = createAuthClient();
  const { data, error } = await client.auth.getUser(access);

  if (error || !data.user || !isAdmin(data.user.app_metadata)) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const secure = process.env.NODE_ENV === "production";
  const response = NextResponse.redirect(new URL(target, request.url));
  response.cookies.set(ACCESS_COOKIE, access, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_MAX_AGE,
  });
  response.cookies.set(REFRESH_COOKIE, refresh, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_MAX_AGE,
  });
  return response;
}
