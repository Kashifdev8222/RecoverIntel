import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/knowledge/Breadcrumbs";
import { ExperienceForm } from "@/components/research/ExperienceForm";

export const metadata: Metadata = {
  title: "Share Your Financial Platform Experience",
  description:
    "Voluntarily share your experience with a financial platform for consumer research. Free and anonymous — contact details are optional.",
};

export default function ShareYourExperiencePage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Consumer Research", href: "/research" },
            { label: "Share Your Experience" },
          ]}
        />
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-950 sm:text-4xl">
          Share Your Experience
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Consumer Research Questionnaire — your experience may help improve
          public understanding of financial platforms and recurring consumer
          concerns. Participation is voluntary and free.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Anonymous submissions are welcome. Our standard questionnaire does
          not ask for exact financial losses, account balances, bank
          statements or identity documents.
        </p>
        <div className="mt-10">
          <ExperienceForm />
        </div>
      </div>
    </Container>
  );
}
