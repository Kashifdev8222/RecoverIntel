import { createServiceClient } from "@/lib/supabase/server";
import { campaignEmails, renderEmail } from "@/lib/email-campaign";
import { sendEmail } from "@/lib/email";
import { site } from "@/lib/site";

const CONSENT_VERSION = "1.0";

const baseUrl = site.url;

type Subscriber = {
  id: string;
  email: string;
  first_name: string | null;
  status: "pending" | "active" | "unsubscribed";
  confirm_token: string;
  unsubscribe_token: string;
  confirmed_at: string | null;
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

/** Creates (or re-opens) a pending subscription and sends the confirmation email. */
export async function subscribeToNewsletter({
  email,
  firstName,
  source,
}: {
  email: string;
  firstName?: string;
  source?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();
  if (!isValidEmail(cleanEmail)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (cleanEmail.length > 320) {
    return { ok: false, error: "Email address is too long." };
  }

  const client = createServiceClient();
  const { data: existing } = await client
    .from("newsletter_subscribers")
    .select("id, status")
    .eq("email", cleanEmail)
    .maybeSingle();

  let subscriber: Subscriber | null = null;

  if (existing) {
    if (existing.status === "active") {
      return { ok: false, error: "This email address is already subscribed." };
    }
    const { data, error } = await client
      .from("newsletter_subscribers")
      .update({
        first_name: firstName?.trim() ? firstName.trim().slice(0, 100) : null,
        status: "pending",
        confirm_token: crypto.randomUUID(),
        consent_version: CONSENT_VERSION,
        source: source ?? "footer",
        subscribed_at: new Date().toISOString(),
        confirmed_at: null,
        unsubscribed_at: null,
      })
      .eq("id", existing.id)
      .select("*")
      .single();
    if (error || !data) return { ok: false, error: "Could not update the subscription." };
    subscriber = data as Subscriber;
  } else {
    const { data, error } = await client
      .from("newsletter_subscribers")
      .insert({
        email: cleanEmail,
        first_name: firstName?.trim() ? firstName.trim().slice(0, 100) : null,
        status: "pending",
        confirm_token: crypto.randomUUID(),
        unsubscribe_token: crypto.randomUUID(),
        consent_version: CONSENT_VERSION,
        source: source ?? "footer",
      })
      .select("*")
      .single();
    if (error || !data) return { ok: false, error: "Could not create the subscription." };
    subscriber = data as Subscriber;
  }

  const confirmUrl = `${baseUrl}/subscribe/confirm/${subscriber.confirm_token}`;
  await sendEmail({
    to: cleanEmail,
    subject: "Confirm your RecoverIntel subscription",
    html: `<!DOCTYPE html><html lang="en"><body style="margin:0;padding:0;background-color:#f2f7fb;font-family:Arial,Helvetica,sans-serif;">
<div style="max-width:600px;margin:0 auto;padding:32px 16px;">
<div style="background-color:#0d2436;border-radius:12px 12px 0 0;padding:24px 32px;">
<p style="margin:0;color:#ffffff;font-size:18px;font-weight:bold;">RecoverIntel</p></div>
<div style="background-color:#ffffff;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 12px 12px;padding:32px;">
<h1 style="margin:0;color:#0d2436;font-size:20px;">Confirm your subscription</h1>
<p style="margin:16px 0 0;color:#334155;font-size:15px;line-height:1.7;">Thank you for subscribing to free RecoverIntel educational updates. Please confirm your subscription by opening the page below and clicking the confirmation button.</p>
<p style="margin:24px 0 0;"><a href="${confirmUrl}" style="background-color:#0d9488;color:#ffffff;text-decoration:none;font-size:15px;font-weight:bold;padding:12px 22px;border-radius:8px;display:inline-block;">Confirm subscription</a></p>
<p style="margin:24px 0 0;color:#64748b;font-size:13px;">If you did not subscribe, you can ignore this email.</p>
</div></div></body></html>`,
    step: null,
  });

  return { ok: true };
}

/** Confirms a pending subscription and sends the welcome email. */
export async function confirmSubscription(token: string): Promise<{ ok: boolean; error?: string }> {
  const client = createServiceClient();
  const { data } = await client
    .from("newsletter_subscribers")
    .select("*")
    .eq("confirm_token", token)
    .eq("status", "pending")
    .maybeSingle();

  if (!data) {
    return { ok: false, error: "This confirmation link is invalid or has already been used." };
  }

  const subscriber = data as Subscriber;
  const now = new Date().toISOString();

  const { error } = await client
    .from("newsletter_subscribers")
    .update({ status: "active", confirmed_at: now })
    .eq("id", subscriber.id);

  if (error) {
    return { ok: false, error: "Could not confirm the subscription. Please try again." };
  }

  // Welcome email — step 1 goes out immediately on confirmation.
  const welcome = campaignEmails[0];
  const result = await sendEmail({
    to: subscriber.email,
    subject: welcome.subject,
    html: renderEmail({
      firstName: subscriber.first_name,
      email: welcome,
      unsubscribeToken: subscriber.unsubscribe_token,
    }),
    step: welcome.step,
  });

  if (result.ok) {
    await client.from("email_deliveries").upsert(
      {
        subscriber_id: subscriber.id,
        step: welcome.step,
        email_type: "welcome",
        status: result.provider === "simulated" ? "simulated" : "sent",
      },
      { onConflict: "subscriber_id,step" }
    );
  }

  return { ok: true };
}

/** Unsubscribes via the token embedded in every email. */
export async function unsubscribeNewsletter(token: string): Promise<{ ok: boolean; error?: string }> {
  const client = createServiceClient();
  const { data } = await client
    .from("newsletter_subscribers")
    .select("id, status")
    .eq("unsubscribe_token", token)
    .maybeSingle();

  if (!data) {
    return { ok: false, error: "This unsubscribe link is invalid." };
  }

  if (data.status === "unsubscribed") {
    return { ok: true };
  }

  const { error } = await client
    .from("newsletter_subscribers")
    .update({ status: "unsubscribed", unsubscribed_at: new Date().toISOString() })
    .eq("id", data.id);

  if (error) {
    return { ok: false, error: "Could not unsubscribe. Please try again." };
  }

  return { ok: true };
}

/**
 * Sends all due sequence emails to active subscribers.
 * Called daily by the cron job. Idempotent per subscriber+step.
 */
export async function processDueEmails(): Promise<{ sent: number; failed: number; subscribers: number }> {
  const client = createServiceClient();
  const { data, error } = await client
    .from("newsletter_subscribers")
    .select("*")
    .eq("status", "active")
    .not("confirmed_at", "is", null);

  if (error || !data) {
    return { sent: 0, failed: 1, subscribers: 0 };
  }

  const subscribers = data as Subscriber[];
  let sent = 0;
  let failed = 0;

  for (const subscriber of subscribers) {
    const confirmedAt = new Date(subscriber.confirmed_at as string).getTime();
    if (Number.isNaN(confirmedAt)) continue;
    const daysSince = Math.floor((Date.now() - confirmedAt) / 86_400_000);

    const { data: deliveries } = await client
      .from("email_deliveries")
      .select("step")
      .eq("subscriber_id", subscriber.id);

    const deliveredSteps = new Set((deliveries ?? []).map((d: { step: number }) => d.step));

    for (const email of campaignEmails) {
      if (deliveredSteps.has(email.step)) continue;
      if (daysSince < email.day) continue;

      const result = await sendEmail({
        to: subscriber.email,
        subject: email.subject,
        html: renderEmail({
          firstName: subscriber.first_name,
          email,
          unsubscribeToken: subscriber.unsubscribe_token,
        }),
        step: email.step,
      });

      if (result.ok) {
        await client.from("email_deliveries").upsert(
          {
            subscriber_id: subscriber.id,
            step: email.step,
            email_type: email.heading,
            status: result.provider === "simulated" ? "simulated" : "sent",
          },
          { onConflict: "subscriber_id,step" }
        );
        sent++;
      } else {
        failed++;
      }
    }
  }

  return { sent, failed, subscribers: subscribers.length };
}
