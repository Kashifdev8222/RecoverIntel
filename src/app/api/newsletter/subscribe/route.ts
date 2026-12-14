import { NextResponse } from "next/server";
import { subscribeToNewsletter } from "@/lib/newsletter";

export async function POST(request: Request) {
  let body: { email?: string; firstName?: string; source?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: hidden field filled by bots.
  if (typeof (body as Record<string, unknown>).website_field === "string") {
    const honeypot = (body as Record<string, unknown>).website_field as string;
    if (honeypot.trim() !== "") {
      return NextResponse.json({ ok: true });
    }
  }

  const result = await subscribeToNewsletter({
    email: body.email ?? "",
    firstName: body.firstName,
    source: body.source ?? "footer",
  });

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
