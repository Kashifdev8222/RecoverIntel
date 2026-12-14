import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  LockKeyhole,
  MessageSquareText,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Callout } from "@/components/ui/Callout";

export const metadata: Metadata = {
  title: "Consumer Research",
  description:
    "How voluntarily shared consumer experiences support public awareness and market research at RecoverIntel.",
};

const howItWorks = [
  {
    icon: MessageSquareText,
    title: "Share voluntarily",
    text: "Complete a free questionnaire about your experience. Contact details are optional — anonymous submissions are welcome.",
  },
  {
    icon: BookOpenCheck,
    title: "We review & categorize",
    text: "Submissions are reviewed, categorized and checked for duplicate or inappropriate content. Reports are treated as individual experiences, not verified findings.",
  },
  {
    icon: BarChart3,
    title: "Aggregated insights",
    text: "Research findings are published in aggregated or anonymized formats — with sample sizes, periods and limitations clearly stated.",
  },
];

export default function ResearchPage() {
  return (
    <>
      <section className="bg-brand-950">
        <Container className="py-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">
            Consumer Research
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Your experience can make a difference
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            By voluntarily sharing your experience, you can contribute to
            research that helps identify recurring consumer concerns and
            improve public awareness of financial platform risks.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton href="/research/share-your-experience" variant="primary" size="lg">
              Share Your Experience
            </LinkButton>
            <LinkButton href="/research/methodology" variant="outline" size="lg">
              Our Research Methodology
            </LinkButton>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title="Transparent by design"
            description="Participation is free, anonymous submissions are welcome, and research access is never a condition for using our educational resources."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {howItWorks.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h2 className="mt-4 text-lg font-bold text-brand-950">
                  {title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-16">
        <Container>
          <div className="mx-auto max-w-3xl space-y-4">
            <Callout variant="danger" title="We will never request access">
              RecoverIntel will never request access to your bank account,
              trading account, cryptocurrency wallet or personal financial
              credentials — including through research participation.
            </Callout>
            <Callout variant="info" title="What we do not collect">
              Our standard questionnaire does not ask for exact financial
              losses, account balances, bank statements or identity documents.
              Please do not include them in your description.
            </Callout>
            <Callout variant="success" title="Privacy protected">
              Contact details are optional. Research contact permission is
              never treated as permission for sales calls, and submissions are
              not transferred to sales teams. See our Privacy Policy.
            </Callout>
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/research/statistics"
              className="inline-flex items-center gap-1.5 font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800"
            >
              View published research statistics
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="text-center">
          <LockKeyhole className="mx-auto size-10 text-slate-400" aria-hidden />
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-brand-950">
            Questions about research?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">
            Our Research Methodology page explains exactly how submissions are
            collected, reviewed and published — including limitations.
          </p>
          <div className="mt-6 flex justify-center">
            <LinkButton href="/research/methodology" variant="outlineDark">
              Read the Methodology
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
