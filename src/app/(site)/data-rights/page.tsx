import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Data Rights",
  description:
    "How to request access to, correction of or deletion of your personal information held by RecoverIntel.",
};

export default function DataRightsPage() {
  return (
    <LegalPage
      title="Data Rights"
      intro="You have rights over your personal information. This page explains how to exercise them."
    >
      <LegalSection title="1. Your rights">
        <p>
          Subject to applicable data protection law, you may request:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Access to the personal information we hold about you.</li>
          <li>Correction of inaccurate or incomplete information.</li>
          <li>Deletion of your personal information.</li>
          <li>Restriction of or objection to certain processing.</li>
          <li>A copy of your information in a portable format.</li>
          <li>Withdrawal of consent at any time.</li>
        </ul>
      </LegalSection>

      <LegalSection title="2. How to make a request">
        <p>
          Requests can be submitted through our Contact page or our designated
          privacy contact channel, with the subject line &quot;Data rights
          request&quot;. To help us locate your information, please include:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>The email address or name you used in your submission (if any).</li>
          <li>The approximate date of your submission.</li>
          <li>The specific right you wish to exercise.</li>
        </ul>
        <p>
          Please do not include passwords, recovery phrases, identity documents
          or other confidential material.
        </p>
      </LegalSection>

      <LegalSection title="3. Verification">
        <p>
          We may need to verify your identity before completing a request to
          protect your information. We will only ask for the minimum
          information necessary.
        </p>
      </LegalSection>

      <LegalSection title="4. Timing and fees">
        <p>
          We aim to respond within the timeframes required by applicable law,
          typically without charge. Complex or repeated requests may take
          longer, and in limited cases permitted by law a reasonable fee may
          apply.
        </p>
      </LegalSection>

      <LegalSection title="5. Complaints">
        <p>
          If you are not satisfied with our response, you may complain to your
          local data protection supervisory authority.
        </p>
      </LegalSection>

      <LegalSection title="6. Related documents">
        <p>
          For more detail, see our Privacy Policy and Cookie Policy.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
