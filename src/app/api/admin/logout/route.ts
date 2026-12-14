import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("ri_access", "", { path: "/", maxAge: 0 });
  response.cookies.set("ri_refresh", "", { path: "/", maxAge: 0 });
  return response;
}
