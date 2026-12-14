import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const ISSUE_OPTIONS = [
  "Difficulty withdrawing funds",
  "Unexpected charges or fees",
  "Misleading investment information",
  "Account access restrictions",
  "Poor customer support",
  "Pressure to make further payments",
  "Suspected unauthorized transactions",
  "Suspicious recovery offers",
  "Other concerns",
];

const INTEREST_OPTIONS = [
  "Recognizing financial fraud",
  "Verifying financial companies",
  "Understanding withdrawal procedures",
  "Protecting personal information",
  "Avoiding recovery scams",
  "Understanding financial risks",
  "Finding official reporting resources",
];

const YES_NO = ["Yes", "No", "Not sure"];

function cleanText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, maxLength);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field; reject silently.
  if (typeof body.website_field === "string" && body.website_field.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const country = cleanText(body.country, 100);
  const serviceType = cleanText(body.serviceType, 100);
  const companyName = cleanText(body.companyName, 200);
  const privacyAck = body.privacyAck === true;

  if (!country || !serviceType || !companyName || !privacyAck) {
    return NextResponse.json(
      { ok: false, error: "Required fields are missing." },
      { status: 400 }
    );
  }

  const issues = Array.isArray(body.issues)
    ? body.issues.filter(
        (v): v is string => typeof v === "string" && ISSUE_OPTIONS.includes(v)
      )
    : [];

  const educationalInterests = Array.isArray(body.educationalInterests)
    ? body.educationalInterests.filter(
        (v): v is string => typeof v === "string" && INTEREST_OPTIONS.includes(v)
      )
    : [];

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    // Supabase is not configured yet — do not store anything anywhere.
    return NextResponse.json(
      { ok: false, error: "Research database is not configured." },
      { status: 503 }
    );
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });

  const { error } = await supabase.from("research_submissions").insert({
    country,
    period: cleanText(body.period, 100),
    service_type: serviceType,
    company_name: companyName,
    company_website: cleanText(body.companyWebsite, 300),
    discovery_source: cleanText(body.discoverySource, 100),
    issues,
    risks_explained:
      typeof body.risksExplained === "string" && YES_NO.includes(body.risksExplained)
        ? body.risksExplained
        : null,
    recovery_communications:
      typeof body.recoveryCommunications === "string" &&
      YES_NO.includes(body.recoveryCommunications)
        ? body.recoveryCommunications
        : null,
    experience_description: cleanText(body.description, 10000),
    educational_interests: educationalInterests,
    contact_name: cleanText(body.contactName, 200),
    contact_email: cleanText(body.contactEmail, 320),
    contact_phone: cleanText(body.contactPhone, 100),
    privacy_ack: true,
    contact_permission: body.contactPermission === true,
    newsletter_consent: body.newsletterConsent === true,
    consent_version:
      typeof body.consentVersion === "string"
        ? body.consentVersion.slice(0, 20)
        : null,
  });

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Could not store the submission." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
