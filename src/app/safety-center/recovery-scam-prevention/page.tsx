import type { Metadata } from "next";
import Link from "next/link";
import { SafetyGuidePage, SafetySection, SafetyList } from "@/components/safety/SafetyGuidePage";
import { Callout } from "@/components/ui/Callout";

export const metadata: Metadata = {
  title: "Recovery Scam Warning Signs and Prevention Guide",
  description:
    "How to recognize recovery scams — advance fees, regulator impersonation and guaranteed recovery claims — and protect yourself from repeat victimization.",
};

const warningSigns = [
  "Advance recovery fees — you are asked to pay an initial fee before your funds can be released.",
  "Tax or insurance payments — you are told that taxes, premiums or administrative charges must be paid to an unfamiliar recipient before a transfer can take place.",
  "Cryptocurrency wallet claims — you are shown a wallet or blockchain transaction and told the funds belong to you, without independently verifiable evidence of ownership.",
  "Regulatory impersonation — someone claims to represent a financial regulator, central bank, government department or international authority.",
  "Guaranteed recovery — you are promised that all or a substantial portion of your previous losses will be returned.",
  "Additional investment requirements — you are told you must purchase software, open a trading account or deposit additional funds before receiving your previous money.",
];

export default function RecoveryScamPreventionPage() {
  return (
    <SafetyGuidePage
      title="Recovery Scam Prevention"
      intro="A recovery scam occurs when an individual or organization falsely claims it can recover money previously lost through financial fraud, online investments or trading platforms. These scams frequently target individuals who have already experienced financial difficulties."
    >
      <SafetySection title="How recovery scams reach you">
        <p>
          You may receive an unexpected telephone call, email, text message or
          social media message claiming that your missing funds have been
          identified. The person contacting you may provide documents,
          screenshots, official-looking certificates or supposed financial
          statements.
        </p>
        <Callout variant="warning" title="Documents are not proof" className="mt-4">
          These materials should not be accepted as proof without independent
          verification.
        </Callout>
      </SafetySection>

      <SafetySection title="Six recovery scam warning signs">
        <SafetyList items={warningSigns} />
      </SafetySection>

      <SafetySection title="How to protect yourself">
        <SafetyList
          items={[
            "Verify the organization independently — never rely exclusively on documents or website links provided by the person contacting you.",
            "Check whether the company requires regulatory authorization and whether it holds the appropriate permissions.",
            "Do not send additional money simply because you have been promised a larger payment in return.",
          ]}
        />
      </SafetySection>

      <SafetySection title="Does every recovery service constitute a scam?">
        <p>
          No. Legitimate legal professionals and appropriately authorized
          claims management companies may provide relevant services. However,
          their credentials, permissions, contractual terms and fees should be
          independently verified before engagement.
        </p>
        <p>
          No legitimate professional should guarantee an outcome that cannot
          be guaranteed.
        </p>
        <Callout variant="info" title="RecoverIntel's position" className="mt-4">
          RecoverIntel does not recover funds, manage claims, collect recovery
          fees or arrange financial settlements. We provide free educational
          information to help consumers recognize risks and locate official
          resources.
        </Callout>
      </SafetySection>

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-lg font-bold text-brand-950">Keep learning</h2>
        <ul className="mt-3 space-y-2 text-[15px]">
          <li>
            <Link href="/knowledge-center/recovery-scam-prevention/recovery-scams-what-you-need-to-know" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800">
              Full article: Recovery Scams — What You Need to Know
            </Link>
          </li>
          <li>
            <Link href="/knowledge-center/recovery-scam-prevention/how-to-avoid-becoming-a-victim-of-financial-fraud-again" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800">
              Full article: How to Avoid Becoming a Victim of Financial Fraud Again
            </Link>
          </li>
          <li>
            <Link href="/safety-center/quiz" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800">
              Test yourself: Financial Fraud Awareness Quiz
            </Link>
          </li>
        </ul>
      </section>
    </SafetyGuidePage>
  );
}
