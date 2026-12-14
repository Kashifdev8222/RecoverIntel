import type { Metadata } from "next";
import { LockKeyhole } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/knowledge/Breadcrumbs";
import { SafetyAssessment } from "@/components/tools/SafetyAssessment";

export const metadata: Metadata = {
  title: "Free Financial Safety Assessment",
  description:
    "A free, anonymous, educational assessment that helps you recognize common financial fraud warning signs. Runs entirely in your browser.",
};

export default function AssessmentPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Financial Safety Center", href: "/safety-center" },
            { label: "Financial Safety Assessment" },
          ]}
        />
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-950 sm:text-4xl">
          Financial Safety Assessment
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          This assessment helps you recognize common financial fraud warning
          signs. It does not determine whether fraud has occurred.
        </p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1.5 text-sm font-medium text-slate-600">
          <LockKeyhole className="size-4 text-teal-700" aria-hidden />
          Your answers stay in your browser — they are never saved, transmitted
          or used to profile you.
        </p>
        <div className="mt-10">
          <SafetyAssessment />
        </div>
      </div>
    </Container>
  );
}
