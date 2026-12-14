import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Callout } from "@/components/ui/Callout";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "RecoverIntel is a free financial information, consumer awareness and market research platform operated by AI Geeks Limited.",
};

const whatWeDo = [
  {
    icon: BookOpen,
    title: "Free financial education",
    text: "Articles, guides, assessments and checklists that help consumers recognize warning signs and understand financial risks — free and without registration.",
  },
  {
    icon: Users,
    title: "Consumer awareness",
    text: "Information that helps individuals understand what may have happened to them and how to protect themselves from further harm.",
  },
  {
    icon: Scale,
    title: "Market research",
    text: "Voluntarily submitted consumer experiences support aggregated, anonymized research into recurring financial platform concerns.",
  },
  {
    icon: ShieldCheck,
    title: "Official resources",
    text: "A directory of recognized financial regulators, consumer protection organizations and official reporting channels.",
  },
];

const whatWeAreNot = [
  "A fund recovery service — we do not recover funds, manage claims or arrange settlements.",
  "A financial regulator or government organization.",
  "A provider of financial, investment or legal advice.",
  "A platform that charges for consumer submissions or promises financial recovery.",
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-brand-950">
        <Container className="py-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">
            About Us
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Free information. Honest guidance. No false promises.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            RecoverIntel is a free financial information, consumer awareness
            and market research platform. We exist to help individuals
            understand financial risks, recognize misleading schemes and know
            where to seek legitimate assistance.
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title="Education first, always free"
            description="Our public educational resources are available without registration or mandatory submission of personal information."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {whatWeDo.map(({ icon: Icon, title, text }) => (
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

      <section className="bg-slate-50">
        <Container className="py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl">
                What RecoverIntel is not
              </h2>
              <ul className="mt-6 space-y-3">
                {whatWeAreNot.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 size-5 shrink-0 text-teal-600"
                      aria-hidden
                    />
                    <span className="leading-relaxed text-slate-600">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <Callout variant="danger" title="We will never request access">
                RecoverIntel will never request access to your bank account,
                trading account, cryptocurrency wallet or personal financial
                credentials.
              </Callout>
              <Callout variant="info" title="No charges. No promises.">
                We do not charge for submitting consumer experiences, promise
                financial recovery or request payments to release funds.
              </Callout>
              <Callout variant="success" title="Transparency by design">
                Who operates RecoverIntel, how submissions are used and how
                research is conducted are explained publicly — see our
                Corporate Transparency page.
              </Callout>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-950">
            Learn more about how we operate
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton href="/about/mission" variant="secondary">
              Our Mission
              <ArrowRight className="size-4" aria-hidden />
            </LinkButton>
            <LinkButton href="/about/transparency" variant="outlineDark">
              Corporate Transparency
            </LinkButton>
            <LinkButton href="/faq" variant="outlineDark">
              Frequently Asked Questions
            </LinkButton>
            <LinkButton href="/contact" variant="outlineDark">
              Contact Us
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
