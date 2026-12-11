import { Construction } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";

export function PlaceholderPage({
  title,
  phase,
  description,
}: {
  title: string;
  phase: string;
  description?: string;
}) {
  return (
    <Container className="py-24">
      <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
        <Construction className="mx-auto size-10 text-slate-400" aria-hidden />
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-brand-950">
          {title}
        </h1>
        <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-teal-700">
          Coming in {phase}
        </p>
        {description && (
          <p className="mt-4 text-slate-600">{description}</p>
        )}
        <div className="mt-8 flex justify-center">
          <LinkButton href="/" variant="secondary">
            Back to Home
          </LinkButton>
        </div>
      </div>
    </Container>
  );
}
