import { Container } from "@/components/ui/Container";
import { Callout } from "@/components/ui/Callout";

export function LegalPage({
  title,
  intro,
  updated = "December 11, 2026",
  children,
}: {
  title: string;
  intro?: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
          RecoverIntel
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-slate-500">Last updated: {updated}</p>
        {intro && (
          <p className="mt-5 leading-relaxed text-slate-600">{intro}</p>
        )}
        <Callout
          variant="warning"
          title="Draft document — subject to legal review"
          className="mt-6"
        >
          This document is a working draft and will be reviewed by qualified
          legal professionals before public launch. If anything here concerns
          you, please contact us.
        </Callout>
        <div className="mt-10 space-y-10">{children}</div>
      </div>
    </Container>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-xl font-bold text-brand-950">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
        {children}
      </div>
    </section>
  );
}
