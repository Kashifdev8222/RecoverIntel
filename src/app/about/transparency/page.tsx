import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Callout } from "@/components/ui/Callout";
import { LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Corporate Transparency",
  description:
    "Who operates RecoverIntel, the corporate relationship with AI Geeks Limited, and how consumer information is handled.",
};

export default function TransparencyPage() {
  return (
    <>
      <section className="bg-brand-950">
        <Container className="py-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">
            Corporate Transparency
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            You deserve to know who runs this platform
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Trust is earned through openness. This page explains who operates
            RecoverIntel, how it relates to other businesses and how your
            information is used.
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-12">
            <LegalSection title="Who operates RecoverIntel">
              <p>
                RecoverIntel is a trading name of AI Geeks Limited, a privately
                operated company. RecoverIntel is not a government
                organization, financial regulator or consumer compensation
                scheme.
              </p>
            </LegalSection>

            <LegalSection title="Corporate relationship disclosure">
              <p>
                AI Geeks Limited also operates an AI-powered trading software
                business. This relationship is disclosed for transparency.
              </p>
              <p>
                RecoverIntel&apos;s educational content is not a
                recommendation to purchase products from AI Geeks Limited or
                any other software provider, and the educational platform is
                operated independently of any sales process.
              </p>
              <Callout variant="info" title="Why this matters">
                Many fraudulent schemes hide their ownership structure.
                Publishing ours — including the link to a commercial software
                business — is part of our commitment to honest, verifiable
                operations.
              </Callout>
            </LegalSection>

            <LegalSection title="Education and sales are kept separate">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Consumer research submissions are not transferred to sales
                  teams and are not used to profile potential customers.
                </li>
                <li>
                  Research contact permission is not treated as permission for
                  sales calls.
                </li>
                <li>
                  Access to free educational information is never conditioned
                  on research participation or any purchase.
                </li>
                <li>
                  The Financial Safety Assessment runs entirely in the
                  visitor&apos;s browser — answers are not saved, transmitted
                  or profiled.
                </li>
              </ul>
            </LegalSection>

            <LegalSection title="What we never do">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  We never request access to your bank account, trading
                  account, cryptocurrency wallet or personal financial
                  credentials.
                </li>
                <li>
                  We never charge for submitting consumer experiences or for
                  access to educational resources.
                </li>
                <li>
                  We never promise financial recovery or request payments to
                  release funds.
                </li>
                <li>
                  We never publish identifiable experiences without an
                  appropriate legal basis and, where required, permission.
                </li>
              </ul>
            </LegalSection>

            <LegalSection title="Research transparency">
              <p>
                How consumer submissions are collected, reviewed and published
                is explained in our Research Methodology. Public statistics
                are aggregated and anonymized, and we do not publish
                fictitious numbers, testimonials or recovery success rates.
              </p>
            </LegalSection>

            <LegalSection title="Not affiliated with regulators">
              <p>
                Our Official Resources directory links to recognized
                regulators and consumer protection organizations for your
                convenience. RecoverIntel is not affiliated with, endorsed by
                or acting on behalf of any of these organizations.
              </p>
            </LegalSection>

            <LegalSection title="Questions?">
              <p>
                If you have questions about our corporate structure or
                operations, please contact us — or review our Privacy Policy
                and Terms &amp; Conditions.
              </p>
            </LegalSection>
          </div>
        </Container>
      </section>
    </>
  );
}
