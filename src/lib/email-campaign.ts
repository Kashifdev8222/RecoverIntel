import { site } from "@/lib/site";

const baseUrl = site.url;

export type CampaignEmail = {
  step: number;
  /** Day after confirmation the email becomes due. */
  day: number;
  subject: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  cta: { label: string; url: string };
};

/**
 * The six-email educational awareness series. Educational content only —
 * this campaign is not a sales funnel.
 */
export const campaignEmails: CampaignEmail[] = [
  {
    step: 1,
    day: 0,
    subject: "Welcome to RecoverIntel — free educational resources",
    heading: "Welcome to RecoverIntel",
    paragraphs: [
      "Thank you for subscribing to RecoverIntel.",
      "Our mission is to provide free educational information that helps individuals better understand financial risks, recognize misleading investment opportunities and protect their personal information.",
    ],
    bullets: [
      "Financial fraud prevention.",
      "Trading platform and withdrawal issues.",
      "Recovery scam awareness.",
      "Financial company verification.",
      "Cryptocurrency and digital security.",
    ],
    cta: { label: "Visit the Knowledge Center", url: `${baseUrl}/knowledge-center` },
  },
  {
    step: 2,
    day: 3,
    subject: "Recovery scams: recognize the warning signs",
    heading: "Recognizing recovery scams",
    paragraphs: [
      "Individuals who have previously experienced financial losses may receive unexpected communications from people claiming that their money has been located or can be recovered.",
      "Please remain cautious if someone requests advance payments, promises guaranteed recovery, claims to represent a financial regulator, requests remote access to your device or asks for additional investments before releasing funds.",
      "Always verify organizations independently and never provide private financial credentials.",
    ],
    cta: {
      label: "Read the Recovery Scam Awareness Guide",
      url: `${baseUrl}/knowledge-center/recovery-scam-prevention/recovery-scams-what-you-need-to-know`,
    },
  },
  {
    step: 3,
    day: 7,
    subject: "How to verify a financial company",
    heading: "Verifying financial companies",
    paragraphs: [
      "Before engaging with a financial company, it is important to independently verify its identity and understand the services it provides.",
      "A professional website or company registration does not automatically establish financial regulatory authorization.",
      "Our free verification guide explains how to review corporate information, regulatory permissions, contractual terms and financial risks.",
      "Taking sufficient time to conduct independent research can help you make more informed decisions.",
    ],
    cta: {
      label: "Read the Company Verification Guide",
      url: `${baseUrl}/knowledge-center/broker-verification/how-to-verify-an-online-broker-or-financial-service-provider`,
    },
  },
  {
    step: 4,
    day: 14,
    subject: "Protect your accounts and personal data",
    heading: "Protect your accounts",
    paragraphs: [
      "Protecting your personal and financial information is an important part of preventing online fraud.",
      "We recommend using strong, unique passwords, enabling multi-factor authentication and avoiding remote-access requests from unfamiliar individuals.",
      "Never share cryptocurrency recovery phrases, banking passwords or authentication codes.",
      "If you suspect unauthorized access, contact your financial institution through independently verified official channels.",
    ],
    cta: {
      label: "Explore Digital Security Resources",
      url: `${baseUrl}/safety-center/digital-security`,
    },
  },
  {
    step: 5,
    day: 21,
    subject: "Avoiding further financial losses",
    heading: "Avoiding further financial losses",
    paragraphs: [
      "Experiencing financial losses can make it tempting to pursue opportunities that promise rapid financial recovery.",
      "However, new investments, automated trading systems and financial software cannot guarantee that previous losses will be recovered.",
      "Take sufficient time to understand the risks, independently verify financial companies and avoid making decisions under pressure.",
      "Our educational resources are designed to help you recognize warning signs and protect yourself from further financial harm.",
    ],
    cta: {
      label: "Read Our Financial Safety Guide",
      url: `${baseUrl}/knowledge-center/recovery-scam-prevention/how-to-avoid-becoming-a-victim-of-financial-fraud-again`,
    },
  },
  {
    step: 6,
    day: 30,
    subject: "Your free financial safety checklist",
    heading: "Your financial safety checklist",
    paragraphs: [
      "We have prepared a free Financial Safety Checklist to help you evaluate financial opportunities more carefully.",
      "The checklist covers company verification, regulatory information, contractual terms, payment security and common fraud warning signs.",
      "You can use this resource whenever you are considering a financial product or service.",
      "Remember that independent research and understanding financial risks are essential parts of making informed decisions.",
    ],
    cta: {
      label: "Access the Financial Safety Checklist",
      url: `${baseUrl}/safety-center/verification-checklist`,
    },
  },
];

export function renderEmail({
  firstName,
  email,
  unsubscribeToken,
}: {
  firstName: string | null;
  email: CampaignEmail;
  unsubscribeToken: string;
}): string {
  const name = firstName?.trim() ? firstName.trim() : "subscriber";
  const bulletHtml = email.bullets
    ? `<ul style="margin:16px 0;padding-left:22px;">${email.bullets
        .map((b) => `<li style="margin-bottom:8px;line-height:1.6;">${b}</li>`)
        .join("")}</ul>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:0;background-color:#f2f7fb;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:32px 16px;">
    <div style="background-color:#0d2436;border-radius:12px 12px 0 0;padding:24px 32px;">
      <p style="margin:0;color:#ffffff;font-size:18px;font-weight:bold;">RecoverIntel</p>
      <p style="margin:4px 0 0;color:#5eead4;font-size:12px;letter-spacing:2px;text-transform:uppercase;">Educational updates</p>
    </div>
    <div style="background-color:#ffffff;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 12px 12px;padding:32px;">
      <p style="margin:0;color:#334155;font-size:14px;">Dear ${name},</p>
      <h1 style="margin:20px 0 0;color:#0d2436;font-size:22px;">${email.heading}</h1>
      ${email.paragraphs.map((p) => `<p style="margin:16px 0 0;color:#334155;font-size:15px;line-height:1.7;">${p}</p>`).join("")}
      ${bulletHtml}
      <p style="margin:28px 0 0;">
        <a href="${email.cta.url}" style="background-color:#0d9488;color:#ffffff;text-decoration:none;font-size:15px;font-weight:bold;padding:12px 22px;border-radius:8px;display:inline-block;">${email.cta.label}</a>
      </p>
      <p style="margin:28px 0 0;padding-top:20px;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px;line-height:1.6;">
        RecoverIntel is a free informational and consumer research platform. We do not provide fund recovery services, investment advice or claims management.<br><br>
        Kind regards,<br>RecoverIntel Education Team
      </p>
    </div>
    <p style="margin:20px 0 0;text-align:center;color:#94a3b8;font-size:12px;line-height:1.6;">
      You are receiving this email because you subscribed to free RecoverIntel educational updates.<br>
      <a href="${baseUrl}/unsubscribe/${unsubscribeToken}" style="color:#0d9488;">Unsubscribe</a> · <a href="${baseUrl}/privacy-policy" style="color:#0d9488;">Privacy Policy</a>
    </p>
  </div>
</body>
</html>`;
}
