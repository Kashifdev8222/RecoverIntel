import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Eye,
  GraduationCap,
  HandHeart,
  Scale,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Mission",
  description:
    "Why RecoverIntel exists: free education, consumer awareness and research to help people protect themselves from financial fraud.",
};

const principles = [
  {
    icon: GraduationCap,
    title: "Free education",
    text: "High-quality educational resources must be accessible to everyone, without registration, payment or mandatory data collection.",
  },
  {
    icon: Eye,
    title: "Honest expectations",
    text: "We never promise financial recovery, guaranteed outcomes or quick fixes. Our content tells the truth about risk.",
  },
  {
    icon: Scale,
    title: "Transparency",
    text: "Who operates RecoverIntel, how research works and how information is handled are explained in plain language.",
  },
  {
    icon: ShieldCheck,
    title: "Protection first",
    text: "Our priority is helping people avoid further financial harm — not selling products or collecting sales leads.",
  },
  {
    icon: HandHeart,
    title: "Respect for experience",
    text: "People who have already experienced financial losses are treated with dignity. Participation in research is always voluntary.",
  },
];

export default function MissionPage() {
  return (
    <>
      <section className="bg-brand-950">
        <Container className="py-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">
            Our Mission
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Understanding before decisions. Protection before promises.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Financial fraud, misleading investment promotions and withdrawal
            restrictions affect consumers around the world. RecoverIntel
            exists to give people the knowledge they need to recognize these
            risks, protect themselves and avoid further harm.
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="What drives us"
            title="Our guiding principles"
            description="These principles shape every page, tool and communication on RecoverIntel."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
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
        <Container className="py-16 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl">
            What we hope to achieve
          </h2>
          <div className="mx-auto mt-8 grid max-w-4xl gap-6 text-left sm:grid-cols-3">
            {[
              {
                title: "Fewer victims",
                text: "People who understand common warning signs are harder to defraud.",
              },
              {
                title: "Less repeat harm",
                text: "Recovery scams prey on people who have already lost money. Awareness breaks that cycle.",
              },
              {
                title: "Better decisions",
                text: "Independent verification, patience and education protect people from misleading opportunities.",
              },
            ].map(({ title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-lg font-bold text-brand-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {text}
                </p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-slate-600">
            RecoverIntel is an informational and consumer research platform —
            not a fund recovery service. We measure success by the people who
            avoid harm, not by the money we can charge.
          </p>
        </Container>
      </section>
    </>
  );
}
