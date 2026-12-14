import type { Metadata } from "next";
import Link from "next/link";
import { SafetyGuidePage, SafetySection, SafetyList } from "@/components/safety/SafetyGuidePage";
import { Callout } from "@/components/ui/Callout";

export const metadata: Metadata = {
  title: "Digital Security",
  description:
    "Protect your passwords, accounts, devices and cryptocurrency wallets from fraud and unauthorized access.",
};

const neverShare = [
  "Recovery phrase or seed phrase.",
  "Private keys.",
  "Wallet passwords.",
  "Authentication codes.",
  "Remote access to your wallet application.",
];

const neverAllowAccess = [
  "Online banking accounts.",
  "Cryptocurrency wallets.",
  "Email accounts.",
  "Financial documents.",
  "Password managers.",
  "Authentication applications.",
  "Payment card information.",
];

export default function DigitalSecurityPage() {
  return (
    <SafetyGuidePage
      title="Digital Security"
      intro="Protecting your personal and financial information is one of the most effective ways to prevent online fraud. These habits apply to everyone — especially if you use online trading platforms or cryptocurrency."
    >
      <SafetySection title="Protect your accounts">
        <SafetyList
          items={[
            "Use strong, unique passwords for every account — a password manager can help.",
            "Enable multi-factor authentication wherever it is available.",
            "Never share verification codes, passwords or private financial credentials with anyone, including people who claim to be helping you.",
            "Use updated software and avoid installing applications or browser extensions recommended by unfamiliar financial representatives.",
          ]}
        />
      </SafetySection>

      <SafetySection title="Never allow unverified remote access">
        <p>
          An unfamiliar person should never require remote access to install
          financial software, verify a transaction, assist with a withdrawal
          or recover lost funds. Once access is granted, sensitive personal
          information, financial accounts and authentication messages may
          become exposed.
        </p>
        <p>Never allow unverified individuals to access:</p>
        <SafetyList items={neverAllowAccess} />
      </SafetySection>

      <SafetySection title="Protect your cryptocurrency wallet">
        <p>Never share your:</p>
        <SafetyList items={neverShare} />
        <Callout variant="danger" title="Recovery phrase = full control" className="mt-4">
          Anyone who obtains your recovery phrase or private key may gain
          control of the associated assets. No legitimate process ever
          requires you to share them.
        </Callout>
        <p className="mt-4">
          Do not connect your wallet to an unfamiliar website or approve
          transactions you do not understand.
        </p>
      </SafetySection>

      <SafetySection title="If you have already granted suspicious access">
        <SafetyList
          items={[
            "Disconnect the affected device from the internet if you suspect unauthorized activity.",
            "Use a separate trusted device to contact your bank or financial provider.",
            "Change potentially compromised passwords from a secure device.",
            "Review active sessions and account security settings.",
            "Obtain assistance from a trusted cybersecurity professional where necessary.",
            "Do not reconnect with the suspicious individual simply because they claim they can resolve the problem.",
          ]}
        />
      </SafetySection>

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-lg font-bold text-brand-950">Keep learning</h2>
        <ul className="mt-3 space-y-2 text-[15px]">
          <li>
            <Link href="/knowledge-center/digital-security/cryptocurrency-fraud-and-digital-wallet-protection" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800">
              Full article: Cryptocurrency Fraud and Digital Wallet Protection
            </Link>
          </li>
          <li>
            <Link href="/knowledge-center/digital-security/remote-access-fraud-protect-your-computer-and-mobile-device" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800">
              Full article: Remote-Access Fraud — Protect Your Computer and Mobile Device
            </Link>
          </li>
          <li>
            <Link href="/safety-center/verification-checklist" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800">
              Use the Company Verification Checklist before any financial commitment
            </Link>
          </li>
        </ul>
      </section>
    </SafetyGuidePage>
  );
}
