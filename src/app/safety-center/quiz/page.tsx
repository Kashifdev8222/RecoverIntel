import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/knowledge/Breadcrumbs";
import { AwarenessQuiz } from "@/components/tools/AwarenessQuiz";

export const metadata: Metadata = {
  title: "Financial Fraud Awareness Quiz",
  description:
    "Test your knowledge of common financial fraud warning signs in about two minutes, with explanations for every answer.",
};

export default function QuizPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Financial Safety Center", href: "/safety-center" },
            { label: "Financial Fraud Awareness Quiz" },
          ]}
        />
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-950 sm:text-4xl">
          Financial Fraud Awareness Quiz
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Test your knowledge of common financial fraud warning signs in
          approximately two minutes — with a clear explanation for every
          answer.
        </p>
        <div className="mt-10">
          <AwarenessQuiz />
        </div>
      </div>
    </Container>
  );
}
