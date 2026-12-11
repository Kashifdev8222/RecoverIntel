import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Legal Disclaimer",
  description:
    "Important limitations of the educational information published on RecoverIntel.",
};

export default function LegalDisclaimerPage() {
  return (
    <LegalPage
      title="Legal Disclaimer"
      intro="Please read this disclaimer carefully. It sets out important limitations of the information published on RecoverIntel."
    >
      <LegalSection title="1. Educational information only">
        <p>
          RecoverIntel provides general educational information about
          financial fraud awareness, consumer protection and financial market
          risks. Nothing on this website constitutes financial, investment,
          legal, tax or other professional advice.
        </p>
        <p>
          Our educational content is not a recommendation to purchase products
          from AI Geeks Limited or any other software provider.
        </p>
      </LegalSection>

      <LegalSection title="2. No individual assessments">
        <p>
          RecoverIntel does not investigate individual cases, determine whether
          fraud has occurred, assess recovery eligibility or intervene in
          financial disputes. Our interactive tools are educational and their
          results do not represent fraud determinations, financial advice or
          recovery eligibility assessments.
        </p>
      </LegalSection>

      <LegalSection title="3. No recovery services or guarantees">
        <p>
          RecoverIntel does not recover funds, manage claims, collect recovery
          fees or arrange financial settlements. We never promise financial
          recovery, and we never request payment to release funds or access to
          your financial accounts, wallets or credentials.
        </p>
        <p>
          If anyone contacts you offering guaranteed recovery in connection
          with this website, treat the communication with extreme caution and
          verify it independently.
        </p>
      </LegalSection>

      <LegalSection title="4. Accuracy and corrections">
        <p>
          We aim to keep our content accurate and up to date, but information
          can change and official details should always be verified directly
          with the relevant organization. Where appropriate, corrections are
          published transparently.
        </p>
      </LegalSection>

      <LegalSection title="5. Third-party resources">
        <p>
          Our Official Resources directory links to external organizations such
          as financial regulators and consumer protection bodies. Links do not
          imply endorsement by, or affiliation with, those organizations, and
          we are not responsible for their content.
        </p>
      </LegalSection>

      <LegalSection title="6. Corporate disclosure">
        <p>
          RecoverIntel is operated by AI Geeks Limited, which also operates an
          AI-powered trading software business. This relationship is disclosed
          for transparency. RecoverIntel&apos;s educational content is
          independent of any commercial product and is not a sales channel.
        </p>
      </LegalSection>

      <LegalSection title="7. Not a regulator or government organization">
        <p>
          RecoverIntel is a privately operated platform. It is not a financial
          regulator, government organization or consumer compensation scheme,
          and it is not affiliated with any financial regulator.
        </p>
      </LegalSection>

      <LegalSection title="8. Seek qualified assistance">
        <p>
          If you believe you have been affected by financial fraud, contact
          your bank or payment provider through official channels, report
          through recognized official reporting organizations and consider
          seeking assistance from an appropriately qualified professional.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
