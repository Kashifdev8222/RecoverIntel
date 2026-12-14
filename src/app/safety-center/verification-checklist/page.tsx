import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/knowledge/Breadcrumbs";
import { VerificationChecklist } from "@/components/tools/VerificationChecklist";

export const metadata: Metadata = {
  title: "Company Verification Checklist",
  description:
    "A free twelve-point interactive checklist to complete before making any financial commitment. Progress is saved only in your browser.",
};

export default function VerificationChecklistPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Financial Safety Center", href: "/safety-center" },
            { label: "Company Verification Checklist" },
          ]}
        />
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-950 sm:text-4xl">
          Company Verification Checklist
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          A twelve-point checklist to work through before you make any
          financial commitment — using official registers and independent
          sources.
        </p>
        <div className="mt-10">
          <VerificationChecklist />
        </div>
      </div>
    </Container>
  );
}
