import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/knowledge/Breadcrumbs";
import { EmergencyBanner } from "@/components/knowledge/EmergencyBanner";

export function SafetyGuidePage({
  title,
  intro,
  showEmergency = true,
  children,
}: {
  title: string;
  intro: string;
  showEmergency?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Financial Safety Center", href: "/safety-center" },
            { label: title },
          ]}
        />
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-950 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">{intro}</p>

        {showEmergency && (
          <div className="mt-8">
            <EmergencyBanner />
          </div>
        )}

        <div className="mt-10 space-y-10">{children}</div>
      </div>
    </Container>
  );
}

export function SafetySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-2xl font-bold tracking-tight text-brand-950">
        {title}
      </h2>
      <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-slate-700">
        {children}
      </div>
    </section>
  );
}

export function SafetyList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-700">
          <span
            className="mt-2 size-2 shrink-0 rounded-full bg-teal-600"
            aria-hidden
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
