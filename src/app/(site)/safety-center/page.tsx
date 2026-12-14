import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  ListChecks,
  LockKeyhole,
  PhoneOff,
  ShieldCheck,
  ShieldPlus,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmergencyBanner } from "@/components/knowledge/EmergencyBanner";
import { GoldenRules } from "@/components/safety/GoldenRules";

export const metadata: Metadata = {
  title: "Financial Safety Center",
  description:
    "Free financial safety resources: the 10 golden rules, emergency guidance, interactive assessments, quizzes and company verification checklists.",
};

const tools = [
  {
    icon: ShieldPlus,
    title: "Financial Safety Assessment",
    text: "Ten yes/no questions that help you recognize common fraud warning signs. Runs entirely in your browser — your answers are never saved.",
    href: "/safety-center/assessment",
  },
  {
    icon: ListChecks,
    title: "Financial Fraud Awareness Quiz",
    text: "Test your knowledge of common financial fraud warning signs in about two minutes, with explanations for every answer.",
    href: "/safety-center/quiz",
  },
  {
    icon: ClipboardCheck,
    title: "Company Verification Checklist",
    text: "A twelve-point interactive checklist to complete before you make any financial commitment.",
    href: "/safety-center/verification-checklist",
  },
];

const guides = [
  {
    icon: ShieldCheck,
    title: "Avoid Being Scammed Again",
    text: "Personal security rules and warning signs for people who have previously experienced financial fraud.",
    href: "/safety-center/avoid-being-scammed-again",
  },
  {
    icon: PhoneOff,
    title: "Recovery Scam Prevention",
    text: "How to recognize and stop recovery scams that target people who have already lost money.",
    href: "/safety-center/recovery-scam-prevention",
  },
  {
    icon: LockKeyhole,
    title: "Digital Security",
    text: "Protect your passwords, accounts, devices and cryptocurrency wallets from unauthorized access.",
    href: "/safety-center/digital-security",
  },
];

export default function SafetyCenterPage() {
  return (
    <>
      <section className="bg-brand-950">
        <Container className="py-20 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-1.5 text-sm font-medium text-teal-300">
            <ShieldCheck className="size-4" aria-hidden />
            Free · Anonymous · Educational
          </p>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Financial Safety Center
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Practical, actionable protection in one place: ten golden rules,
            emergency guidance, quick protection guides and interactive tools —
            all free and available without registration.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton href="#golden-rules" variant="primary" size="lg">
              View the 10 Golden Rules
            </LinkButton>
            <LinkButton href="/safety-center/assessment" variant="outline" size="lg">
              Take the Safety Assessment
            </LinkButton>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <div className="mx-auto max-w-3xl">
            <EmergencyBanner />
          </div>
        </Container>
      </section>

      <section id="golden-rules" className="scroll-mt-24 bg-slate-50 py-20">
        <Container>
          <SectionHeading
            eyebrow="The essentials"
            title="10 Golden Rules of Financial Safety"
            description="These ten rules summarize everything we teach. Read them, remember them and apply them to every financial decision."
          />
          <div className="mt-12">
            <GoldenRules />
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Interactive tools"
            title="Check yourself in minutes"
            description="All tools run in your browser. Nothing you answer is saved, transmitted or used to profile you."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {tools.map(({ icon: Icon, title, text, href }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h2 className="mt-4 text-lg font-bold text-brand-950">
                  {title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {text}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                  Start
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-20">
        <Container>
          <SectionHeading
            eyebrow="Quick protection guides"
            title="Three guides to read now"
            description="Focused, action-oriented summaries of our most important protection topics."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {guides.map(({ icon: Icon, title, text, href }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-teal-50 group-hover:text-teal-700">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h2 className="mt-4 text-lg font-bold text-brand-950">
                  {title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {text}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                  Read guide
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-900">
        <Container className="flex flex-col items-center gap-6 py-16 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white">
            Want to go deeper?
          </h2>
          <p className="max-w-2xl text-slate-300">
            The Knowledge Center contains ten complete educational articles
            with official sources — or find recognized reporting organizations
            in our Official Resources directory.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <LinkButton href="/knowledge-center" variant="primary" size="lg">
              Explore the Knowledge Center
            </LinkButton>
            <LinkButton href="/official-resources" variant="outline" size="lg">
              Official Resources
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
