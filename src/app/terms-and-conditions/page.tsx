import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that govern the use of the RecoverIntel website and its free educational resources.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="These terms govern your use of the RecoverIntel website. By using this website, you agree to these terms. If you do not agree, please do not use the website."
    >
      <LegalSection title="1. About RecoverIntel">
        <p>
          RecoverIntel is a free financial information, consumer awareness and
          market research platform operated by AI Geeks Limited. It is a
          trading name of AI Geeks Limited, which also operates an AI-powered
          trading software business.
        </p>
      </LegalSection>

      <LegalSection title="2. Informational purpose only">
        <p>
          All content on this website is provided for general educational and
          informational purposes only. It does not constitute financial,
          investment, legal, tax or professional advice, and it is not an
          offer or recommendation to buy or sell any financial product or
          service.
        </p>
        <p>
          RecoverIntel does not assess individual investment opportunities,
          determine whether fraud has occurred in any specific case, or
          evaluate recovery eligibility.
        </p>
      </LegalSection>

      <LegalSection title="3. Not a recovery service">
        <p>
          RecoverIntel is not a fund recovery service. We do not recover
          funds, manage claims, collect recovery fees, arrange financial
          settlements or intervene in individual financial disputes. We will
          never request access to your bank account, trading account,
          cryptocurrency wallet or personal financial credentials, and we will
          never request payment to release funds.
        </p>
      </LegalSection>

      <LegalSection title="4. Free educational resources">
        <p>
          Our public educational resources — including articles, assessments,
          quizzes and checklists — are available free of charge and without
          registration or mandatory submission of personal information.
        </p>
      </LegalSection>

      <LegalSection title="5. Acceptable use">
        <p>You agree not to:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Use the website for any unlawful purpose.</li>
          <li>Submit false, misleading or another person&apos;s personal information.</li>
          <li>Attempt to interfere with the operation or security of the website.</li>
          <li>Reproduce or redistribute website content for commercial purposes without permission.</li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Intellectual property">
        <p>
          The content, design and branding of this website are protected by
          applicable intellectual property laws. You may view and use the
          content for personal, non-commercial educational purposes.
        </p>
      </LegalSection>

      <LegalSection title="7. Third-party links">
        <p>
          This website may link to external websites, including official
          regulators and consumer protection organizations. These links are
          provided for information only and do not imply endorsement of, or
          affiliation with, the linked organizations. We are not responsible
          for the content or privacy practices of external websites.
        </p>
      </LegalSection>

      <LegalSection title="8. Disclaimer of warranties">
        <p>
          The website and its content are provided on an &quot;as is&quot; and
          &quot;as available&quot; basis without warranties of any kind, to
          the fullest extent permitted by law. We do not warrant that the
          content is complete, accurate or up to date at all times, and
          official information should always be verified directly with the
          relevant organization.
        </p>
      </LegalSection>

      <LegalSection title="9. Limitation of liability">
        <p>
          To the fullest extent permitted by law, RecoverIntel and AI Geeks
          Limited shall not be liable for any loss or damage arising from your
          use of, or reliance on, this website — including decisions you make
          or fail to make based on its content.
        </p>
      </LegalSection>

      <LegalSection title="10. Consumer research submissions">
        <p>
          Submission of information through our research questionnaire is
          voluntary and subject to our Privacy Policy. You must have the right
          to share any information you submit and must not include credentials,
          identity documents or other confidential material.
        </p>
      </LegalSection>

      <LegalSection title="11. Changes to these terms">
        <p>
          We may update these terms from time to time. Continued use of the
          website after changes are published constitutes acceptance of the
          updated terms.
        </p>
      </LegalSection>

      <LegalSection title="12. Governing law">
        <p>
          These terms are governed by the laws of the jurisdiction in which
          AI Geeks Limited is established, subject to mandatory consumer
          protections that apply to you. [Jurisdiction to be confirmed before
          launch.]
        </p>
      </LegalSection>

      <LegalSection title="13. Contact">
        <p>
          Questions about these terms can be sent through our Contact page.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
