import { NextResponse } from "next/server";
import { confirmSubscription } from "@/lib/newsletter";

export async function POST(request: Request) {
  let body: { token?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (!body.token || typeof body.token !== "string" || body.token.length > 100) {
    return NextResponse.json({ ok: false, error: "Invalid confirmation link." }, { status: 400 });
  }

  const result = await confirmSubscription(body.token);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
