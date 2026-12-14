import type { Metadata } from "next";
import Link from "next/link";
import { SafetyGuidePage, SafetySection, SafetyList } from "@/components/safety/SafetyGuidePage";
import { Callout } from "@/components/ui/Callout";

export const metadata: Metadata = {
  title: "Avoid Being Scammed Again",
  description:
    "Personal security rules and warning signs to protect people who have previously experienced financial fraud from repeat victimization.",
};

const warningSigns = [
  "Contacts you unexpectedly about previous financial losses.",
  "Claims your missing funds have already been located.",
  "Promises guaranteed financial recovery.",
  "Requests an advance payment to release money.",
  "Claims you must pay taxes or insurance before receiving funds.",
  "Offers a new investment opportunity to compensate for previous losses.",
  "Asks you to borrow money or increase your financial commitment.",
  "Requests remote access to your computer.",
  "Asks for banking passwords or cryptocurrency wallet credentials.",
];

const securityRules = [
  "Do not make financial decisions during unsolicited telephone calls.",
  "Do not share verification codes, passwords or private financial credentials.",
  "Do not install remote-access software at the request of unfamiliar individuals.",
  "Do not transfer money until you have independently verified the recipient and understood the purpose of the payment.",
  "Discuss significant financial decisions with a trusted person or an appropriately qualified professional.",
];

export default function AvoidBeingScammedAgainPage() {
  return (
    <SafetyGuidePage
      title="Avoid Being Scammed Again"
      intro="If you have previously experienced financial fraud, you may be approached again by people offering assistance, investment opportunities or supposed fund recovery services. Knowing your name, previous broker or approximate losses does not prove someone is legitimate."
    >
      <SafetySection title="Why repeat fraud happens">
        <p>
          Personal information may have been retained, shared, stolen or
          circulated without your knowledge. Fraudulent operators use this
          information to establish familiarity and gain your confidence.
        </p>
        <p>They may claim to represent:</p>
        <SafetyList
          items={[
            "A financial regulator or government department.",
            "A bank or payment processor.",
            "A law firm or blockchain investigation company.",
            "A financial recovery organization.",
            "A new investment or trading company.",
          ]}
        />
        <p>Always verify these claims independently.</p>
      </SafetySection>

      <SafetySection title="Common warning signs">
        <p>Be particularly cautious if someone:</p>
        <SafetyList items={warningSigns} />
      </SafetySection>

      <SafetySection title="Your personal security rules">
        <SafetyList items={securityRules} />
        <Callout variant="warning" title="Never chase losses with new investments" className="mt-6">
          A new trading system, investment platform or automated software
          product cannot guarantee the recovery of previous losses. Take
          sufficient time to evaluate any financial decision independently.
        </Callout>
      </SafetySection>

      <SafetySection title="If someone contacts you about recovering your money">
        <SafetyList
          items={[
            "End the conversation if you feel pressured.",
            "Do not use contact information supplied by the caller as your only verification method.",
            "Locate the organization's official contact details independently and confirm whether the communication is genuine.",
            "You are never required to make an immediate financial decision simply because someone claims your funds are available for recovery.",
          ]}
        />
      </SafetySection>

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-lg font-bold text-brand-950">Keep learning</h2>
        <ul className="mt-3 space-y-2 text-[15px]">
          <li>
            <Link href="/knowledge-center/recovery-scam-prevention/how-to-avoid-becoming-a-victim-of-financial-fraud-again" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800">
              Full article: How to Avoid Becoming a Victim of Financial Fraud Again
            </Link>
          </li>
          <li>
            <Link href="/knowledge-center/recovery-scam-prevention/recovery-scams-what-you-need-to-know" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800">
              Full article: Recovery Scams — What You Need to Know
            </Link>
          </li>
          <li>
            <Link href="/safety-center/assessment" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800">
              Take the free Financial Safety Assessment
            </Link>
          </li>
        </ul>
      </section>
    </SafetyGuidePage>
  );
}
