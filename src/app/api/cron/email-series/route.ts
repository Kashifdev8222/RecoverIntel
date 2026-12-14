import { NextResponse } from "next/server";
import { processDueEmails } from "@/lib/newsletter";

/**
 * Daily cron job (see vercel.json): sends due educational-series emails.
 * Protected by the CRON_SECRET env var, which Vercel sends automatically
 * in the Authorization header of cron-triggered requests.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json({ ok: false, error: "Cron secret not configured." }, { status: 500 });
  }

  const authorization = request.headers.get("authorization") ?? "";
  if (authorization !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const result = await processDueEmails();
  return NextResponse.json({ ok: true, ...result });
}
