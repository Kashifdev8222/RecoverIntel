import { createServiceClient } from "@/lib/supabase/server";
import { site } from "@/lib/site";

export const EMAIL_FROM = `RecoverIntel Education Team <education@${site.url.replace("https://", "")}>`;

type SendResult = {
  ok: boolean;
  provider: "resend" | "simulated";
  error?: string;
};

/**
 * Sends an email via Resend when RESEND_API_KEY is configured.
 * Otherwise records a simulated delivery so the campaign can be
 * developed and verified without an email provider.
 */
export async function sendEmail({
  to,
  subject,
  html,
  step,
}: {
  to: string;
  subject: string;
  html: string;
  step: number | null;
}): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return logEmail({ to, subject, html, step, provider: "simulated", status: "simulated" });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: [to],
        subject,
        html,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      return logEmail({
        to,
        subject,
        html,
        step,
        provider: "resend",
        status: "failed",
        error: `Resend API error ${response.status}: ${detail.slice(0, 300)}`,
      });
    }

    return logEmail({ to, subject, html, step, provider: "resend", status: "sent" });
  } catch (error) {
    return logEmail({
      to,
      subject,
      html,
      step,
      provider: "resend",
      status: "failed",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}

async function logEmail({
  to,
  subject,
  html,
  step,
  provider,
  status,
  error,
}: {
  to: string;
  subject: string;
  html: string;
  step: number | null;
  provider: "resend" | "simulated";
  status: "sent" | "simulated" | "failed";
  error?: string;
}): Promise<SendResult> {
  try {
    const client = createServiceClient();
    await client.from("email_log").insert({
      recipient: to,
      subject,
      step,
      provider,
      status,
      body_html: html,
      error: error ?? null,
    });
  } catch {
    // Logging must never break the send flow.
  }
  return { ok: status !== "failed", provider, error };
}
