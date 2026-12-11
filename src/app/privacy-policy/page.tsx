import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How RecoverIntel collects, uses and protects personal information submitted through its consumer research platform.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This Privacy Policy explains how RecoverIntel collects, uses and protects personal information. RecoverIntel is a trading name of AI Geeks Limited."
    >
      <LegalSection title="1. Who we are">
        <p>
          RecoverIntel is a free financial information, consumer awareness and
          market research platform. It is operated by AI Geeks Limited
          (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;).
        </p>
      </LegalSection>

      <LegalSection title="2. Information we collect">
        <p>
          We collect information that you voluntarily submit through our
          consumer research questionnaire (&quot;Share Your Experience&quot;),
          which may include:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Country of residence and approximate period of your experience.</li>
          <li>The type of financial service involved and the company or platform name.</li>
          <li>How you discovered the company and a description of your experience in your own words.</li>
          <li>Your educational interests.</li>
          <li>Optional contact details (name, email address, telephone number), only if you choose to provide them.</li>
          <li>Your consent choices and the version of this policy you accepted.</li>
        </ul>
        <p>
          Providing contact information is always optional. You may submit your
          experience anonymously.
        </p>
      </LegalSection>

      <LegalSection title="3. Information we do not collect">
        <p>
          Our standard research questionnaire does not ask for, and you should
          not submit:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Banking passwords, verification codes or authentication details.</li>
          <li>Cryptocurrency recovery phrases or private keys.</li>
          <li>Identity documents, bank statements or full card numbers.</li>
          <li>Exact financial losses or account balances.</li>
        </ul>
        <p>
          Our interactive educational tools — including the Financial Safety
          Assessment, the Financial Fraud Awareness Quiz and the Company
          Verification Checklist — run entirely in your browser. Your answers
          are not transmitted to us, saved in a research database or used to
          profile you.
        </p>
      </LegalSection>

      <LegalSection title="4. How we use your information">
        <p>We use voluntarily submitted information to:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Understand recurring financial platform concerns.</li>
          <li>Support consumer research and statistical analysis.</li>
          <li>Contact you about your submission only where you have given the relevant permission.</li>
          <li>Send free educational updates only where you have separately subscribed to them.</li>
          <li>Respond to enquiries and data rights requests.</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Legal bases">
        <p>
          We process personal information on the basis of your consent, to
          pursue our legitimate interests in operating an educational and
          research platform, and to comply with applicable legal obligations.
          You may withdraw consent at any time; this does not affect the
          lawfulness of processing before withdrawal.
        </p>
      </LegalSection>

      <LegalSection title="6. Sharing and disclosure">
        <p>
          We do not sell personal information. Research submissions are not
          transferred to sales teams and are not used to profile potential
          customers. We may share information with service providers who
          support our platform under appropriate contractual safeguards, or
          where disclosure is required by law.
        </p>
        <p>
          Research findings may be published in aggregated or appropriately
          anonymized formats. Identifiable experiences are not published
          without an appropriate legal basis and, where required, your
          permission.
        </p>
      </LegalSection>

      <LegalSection title="7. Retention">
        <p>
          We keep personal information only for as long as necessary for the
          purposes described in this policy or as required by law, after which
          it is securely deleted or anonymized.
        </p>
      </LegalSection>

      <LegalSection title="8. Your rights">
        <p>
          Subject to applicable law, you may request access to, correction of
          or deletion of your personal information, object to or restrict
          processing, or request data portability. See our Data Rights page
          for how to make a request. You may also complain to your local data
          protection authority.
        </p>
      </LegalSection>

      <LegalSection title="9. Cookies">
        <p>
          See our Cookie Policy for information about the limited use of
          cookies and similar technologies on this website.
        </p>
      </LegalSection>

      <LegalSection title="10. Children">
        <p>
          This website is intended for general audiences and is not directed
          at children. We do not knowingly collect personal information from
          children.
        </p>
      </LegalSection>

      <LegalSection title="11. Changes to this policy">
        <p>
          We may update this policy from time to time. Material changes will
          be reflected in the &quot;Last updated&quot; date above and, where
          appropriate, notified to you.
        </p>
      </LegalSection>

      <LegalSection title="12. Contact">
        <p>
          Questions about this policy or your personal information can be sent
          through our Contact page or our designated privacy contact channel.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
