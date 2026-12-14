import type { Metadata } from "next";
import { Suspense } from "react";
import { BarChart3, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/knowledge/Breadcrumbs";
import { Callout } from "@/components/ui/Callout";
import {
  getResearchStats,
  suppressStats,
  PUBLIC_MIN_GROUP_SIZE,
  PUBLIC_MIN_TOTAL,
  type ResearchStats,
} from "@/lib/supabase/stats";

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

function StatBars({
  title,
  groups,
}: {
  title: string;
  groups: { label: string; count: number }[];
}) {
  if (groups.length === 0) return null;
  const max = Math.max(...groups.map((g) => g.count));
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold text-brand-950">{title}</h2>
      <div className="mt-4 space-y-4">
        {groups.map((group) => (
          <div key={group.label}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="text-slate-700">{group.label}</span>
              <span className="shrink-0 font-semibold text-brand-950">
                {group.count}
              </span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-teal-600"
                style={{ width: `${Math.round((group.count / max) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ChipList({ title, groups }: { title: string; groups: { label: string; count: number }[] }) {
  if (groups.length === 0) return null;
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold text-brand-950">{title}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {groups.map((group) => (
          <span
            key={group.label}
            className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-800"
          >
            {group.label} · {group.count}
          </span>
        ))}
      </div>
    </section>
  );
}

function StatisticsContent({ stats }: { stats: ResearchStats }) {
  const hasAny =
    stats.issues.length > 0 ||
    stats.countries.length > 0 ||
    stats.serviceTypes.length > 0 ||
    stats.educationalInterests.length > 0 ||
    stats.monthly.length > 0;

  return (
    <>
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-slate-600">
          Based on{" "}
          <strong className="text-brand-950">{stats.total}</strong> voluntarily
          submitted consumer experiences · all-time reporting period · groups
          smaller than {PUBLIC_MIN_GROUP_SIZE} submissions are suppressed to
          protect anonymity.
        </p>
      </div>

      {!hasAny ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
          <BarChart3 className="mx-auto size-10 text-slate-400" aria-hidden />
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-600">
            Submissions are still being collected. Statistics will appear here
            once groups reach the minimum size for anonymized publication.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <StatBars title="Reported issues" groups={stats.issues} />
          <StatBars title="Countries of residence" groups={stats.countries} />
          <StatBars title="Financial service types" groups={stats.serviceTypes} />
          <StatBars title="Monthly submissions" groups={stats.monthly} />
        </div>
      )}

      <div className="mt-6">
        <ChipList
          title="Consumer educational interests"
          groups={stats.educationalInterests}
        />
      </div>

      <Callout variant="info" title="How to read these statistics" className="mt-8">
        These figures summarize voluntarily reported consumer experiences.
        They are not independently verified findings about any particular
        company, and voluntary submissions may not represent the wider market.
        See our Research Methodology.
      </Callout>
    </>
  );
}

function StatisticsSkeleton() {
  return (
    <div className="mt-10 animate-pulse space-y-6" aria-hidden>
      <div className="h-20 rounded-2xl bg-slate-100" />
      <div className="h-64 rounded-2xl bg-slate-100" />
      <div className="h-40 rounded-2xl bg-slate-100" />
    </div>
  );
}

async function StatisticsData() {
  let stats: ResearchStats | null = null;
  try {
    stats = suppressStats(await getResearchStats());
  } catch {
    stats = null;
  }

  const showData = stats !== null && stats.total >= PUBLIC_MIN_TOTAL;

  if (showData && stats) {
    return <StatisticsContent stats={stats} />;
  }

  return (
    <>
      <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
        <BarChart3 className="mx-auto size-10 text-slate-400" aria-hidden />
        <h2 className="mt-4 text-xl font-bold text-brand-950">
          No research statistics have been published yet
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
          Statistics will appear here once a meaningful number of consumer
          submissions has been received and reviewed. We publish real data only
          — with reporting period, sample size and methodology clearly stated.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold text-brand-950">
          <ShieldCheck className="size-5 text-teal-700" aria-hidden />
          What will be published
        </h2>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {plannedStatistics.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
            >
              <span
                className="mt-2 size-2 shrink-0 rounded-full bg-teal-600"
                aria-hidden
              />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <Callout variant="info" title="Our commitment" className="mt-8">
        We do not publish fictitious submission numbers, consumer testimonials,
        recovery success rates or statistics designed to make the platform
        appear established. Small groups are suppressed where publication could
        allow individuals to be identified.
      </Callout>
    </>
  );
}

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
          Aggregated, anonymized statistics from consumer experiences
          voluntarily submitted through our research questionnaire.
        </p>

        <Suspense fallback={<StatisticsSkeleton />}>
          <StatisticsData />
        </Suspense>
      </div>
    </Container>
  );
}
