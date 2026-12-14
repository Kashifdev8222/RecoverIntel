import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { verifyAdminSession } from "@/lib/admin-auth";

const ALLOWED_STATUSES = ["none", "pending", "contacted", "closed"];

/**
 * Updates the research follow-up status of a submission.
 * Only meaningful when the submitter gave contact permission —
 * research follow-up must never become sales outreach.
 */
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await verifyAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;

  let body: { status?: unknown; notes?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const status = typeof body.status === "string" ? body.status : null;
  if (!status || !ALLOWED_STATUSES.includes(status)) {
    return NextResponse.json({ ok: false, error: "Invalid follow-up status." }, { status: 400 });
  }
  const notes =
    typeof body.notes === "string" ? body.notes.trim().slice(0, 2000) : "";

  const client = createServiceClient();

  const { data: submission, error: loadError } = await client
    .from("research_submissions")
    .select("id, contact_permission")
    .eq("id", id)
    .maybeSingle();

  if (loadError || !submission) {
    return NextResponse.json({ ok: false, error: "Submission not found." }, { status: 404 });
  }

  if (!submission.contact_permission && status !== "none") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "This submission did not grant research contact permission — follow-up status can only be cleared.",
      },
      { status: 409 }
    );
  }

  const { error } = await client
    .from("research_submissions")
    .update({ followup_status: status, followup_notes: notes || null })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ ok: false, error: "Could not update follow-up status." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, status });
}
