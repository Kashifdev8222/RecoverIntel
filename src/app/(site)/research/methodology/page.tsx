import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/knowledge/Breadcrumbs";
import { SafetySection } from "@/components/safety/SafetyGuidePage";

export const metadata: Metadata = {
  title: "Research Methodology",
  description:
    "How RecoverIntel collects, reviews and publishes voluntarily submitted consumer research information.",
};

export default function MethodologyPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Consumer Research", href: "/research" },
            { label: "Research Methodology" },
          ]}
        />
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-950 sm:text-4xl">
          Our Research Methodology
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          RecoverIntel collects voluntarily submitted consumer experiences to
          improve understanding of online financial platforms, recurring
          consumer concerns and financial awareness needs.
        </p>

        <div className="mt-10 space-y-10">
          <SafetySection title="Information collection">
            <p>
              Consumers may voluntarily submit information about their
              experiences through our research questionnaire. Participation is
              free, and contact details are optional.
            </p>
            <p>
              We encourage participants to provide relevant information
              without including confidential financial credentials, identity
              documents or unnecessary personal information.
            </p>
          </SafetySection>

          <SafetySection title="Research objectives">
            <p>Our research focuses on:</p>
            <ul className="list-disc space-y-1.5 pl-6">
              <li>Common consumer concerns.</li>
              <li>Trading platform and withdrawal issues.</li>
              <li>Financial fraud awareness.</li>
              <li>Recovery scam prevention.</li>
              <li>Consumer education needs.</li>
              <li>General financial market transparency.</li>
            </ul>
          </SafetySection>

          <SafetySection title="Information review">
            <p>
              Submitted information may be reviewed, categorized and checked
              for duplicate or inappropriate content.
            </p>
            <p>
              Consumer submissions represent individual reported experiences
              and do not necessarily constitute independently verified
              findings. RecoverIntel does not determine whether a particular
              company has committed fraud solely on the basis of a consumer
              submission.
            </p>
          </SafetySection>

          <SafetySection title="Research publications">
            <p>
              Research findings may be published in aggregated or appropriately
              anonymized formats.
            </p>
            <p>
              Public reports clearly identify the reporting period, sample
              size, methodology and relevant limitations.
            </p>
          </SafetySection>

          <SafetySection title="Research limitations">
            <p>
              Voluntary consumer submissions may not represent the wider
              financial market or all users of a particular service. Reported
              experiences may be incomplete or subject to individual
              interpretation.
            </p>
            <p>
              Our publications should not be interpreted as definitive
              findings about the conduct of a particular company unless
              supported by reliable, independently verified evidence.
            </p>
          </SafetySection>

          <SafetySection title="Corporate transparency">
            <p>
              RecoverIntel is operated by AI Geeks Limited, which also operates
              an AI-powered trading software business. This relationship is
              disclosed to ensure transparency.
            </p>
          </SafetySection>

          <SafetySection title="Privacy and responsible research">
            <p>
              Personal information is handled in accordance with our published
              Privacy Policy and applicable data protection requirements.
            </p>
            <p>
              RecoverIntel does not use research participation as a condition
              for accessing free educational information, and research
              submissions are not transferred to sales teams.
            </p>
          </SafetySection>
        </div>
      </div>
    </Container>
  );
}
