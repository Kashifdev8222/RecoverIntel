import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How cookies and similar technologies are used on the RecoverIntel website.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro="This policy explains how cookies and similar technologies are used on the RecoverIntel website."
    >
      <LegalSection title="1. What are cookies?">
        <p>
          Cookies are small text files stored on your device when you visit a
          website. They can be used to remember preferences, support website
          functionality or track activity.
        </p>
      </LegalSection>

      <LegalSection title="2. Cookies used on this website">
        <p>
          RecoverIntel is an educational platform. We do not use advertising
          cookies and we do not sell or share your data with advertising
          networks.
        </p>
        <p>We may use:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong className="text-slate-800">Strictly necessary cookies:</strong>{" "}
            required for core website functionality and security, such as
            remembering your consent choices.
          </li>
          <li>
            <strong className="text-slate-800">Functional cookies:</strong>{" "}
            used to remember preferences, such as your progress in the
            interactive Company Verification Checklist, which is stored
            locally on your device.
          </li>
        </ul>
        <p>
          Our interactive educational tools (the Financial Safety Assessment,
          the Financial Fraud Awareness Quiz and the Company Verification
          Checklist) run entirely in your browser. Your answers are not
          transmitted to us.
        </p>
      </LegalSection>

      <LegalSection title="3. Managing cookies">
        <p>
          You can control or delete cookies through your browser settings.
          Disabling strictly necessary cookies may affect the functionality of
          the website.
        </p>
      </LegalSection>

      <LegalSection title="4. Changes to this policy">
        <p>
          We may update this policy from time to time. Changes will be
          reflected in the &quot;Last updated&quot; date above.
        </p>
      </LegalSection>

      <LegalSection title="5. Contact">
        <p>
          Questions about this policy can be sent through our Contact page.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
