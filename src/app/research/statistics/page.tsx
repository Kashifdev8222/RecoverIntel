import type { Metadata } from "next";
import { BarChart3, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/knowledge/Breadcrumbs";
import { Callout } from "@/components/ui/Callout";

export const metadata: Metadata = {
  title: "Market Research & Statistics",
  description:
    "Aggregated and anonymized statistics from voluntarily submitted consumer experiences at RecoverIntel.",
};

const plannedStatistics = [
  "Reported issue categories",
  "Country distribution of submissions",
  "Financial service categories involved",
  "Consumer educational interests",
  "Monthly submission volumes",
  "Recurring consumer concerns",
];

export default function StatisticsPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Consumer Research", href: "/research" },
            { label: "Market Research & Statistics" },
          ]}
        />
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-950 sm:text-4xl">
          Market Research &amp; Statistics
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          This page publishes aggregated, anonymized statistics from consumer
          experiences voluntarily submitted through our research
          questionnaire.
        </p>

        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
          <BarChart3 className="mx-auto size-10 text-slate-400" aria-hidden />
          <h2 className="mt-4 text-xl font-bold text-brand-950">
            No research statistics have been published yet
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
            Statistics will appear here once a meaningful number of consumer
            submissions has been received and reviewed. We publish real data
            only — with reporting period, sample size and methodology clearly
            stated.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-brand-950">
            <ShieldCheck className="size-5 text-teal-700" aria-hidden />
            What will be published
          </h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {plannedStatistics.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                <span className="mt-2 size-2 shrink-0 rounded-full bg-teal-600" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <Callout variant="info" title="Our commitment" className="mt-8">
          We do not publish fictitious submission numbers, consumer
          testimonials, recovery success rates or statistics designed to make
          the platform appear established. Small groups are suppressed where
          publication could allow individuals to be identified.
        </Callout>
      </div>
    </Container>
  );
}
