import type { Metadata } from "next";
import { Suspense } from "react";
import { BarChart3, Globe2, Inbox, Timer } from "lucide-react";
import { getResearchStats } from "@/lib/supabase/stats";

export const metadata: Metadata = {
  title: "Admin Overview",
  robots: { index: false, follow: false },
};


function BarRow({ label, count, max }: { label: string; count: number; max: number }) {
  const pct = max > 0 ? Math.round((count / max) * 100) : 0;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="truncate text-slate-700">{label}</span>
        <span className="shrink-0 font-semibold text-brand-950">{count}</span>
      </div>
      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-teal-600"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function OverviewSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-hidden>
      <div className="h-8 w-36 rounded-lg bg-slate-200" />
      <div className="h-4 w-72 rounded bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="h-32 rounded-2xl bg-slate-100" />
        <div className="h-32 rounded-2xl bg-slate-100" />
        <div className="h-32 rounded-2xl bg-slate-100" />
      </div>
      <div className="h-72 rounded-2xl bg-slate-100" />
    </div>
  );
}

async function OverviewData() {
  const stats = await getResearchStats();
  const maxIssue = Math.max(...stats.issues.map((i) => i.count), 1);
  const maxCountry = Math.max(...stats.countries.map((c) => c.count), 1);
  const maxService = Math.max(...stats.serviceTypes.map((s) => s.count), 1);

  return (
    <div>
      <h1 className="text-2xl font-extrabold tracking-tight text-brand-950">
        Overview
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        Live research submission statistics. Unsuppressed — admin view only.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <Inbox className="size-5" aria-hidden />
            </span>
            <p className="text-sm font-medium text-slate-500">
              Total submissions
            </p>
          </div>
          <p className="mt-4 text-3xl font-extrabold text-brand-950">
            {stats.total}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Timer className="size-5" aria-hidden />
            </span>
            <p className="text-sm font-medium text-slate-500">Last 30 days</p>
          </div>
          <p className="mt-4 text-3xl font-extrabold text-brand-950">
            {stats.last30Days}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <BarChart3 className="size-5" aria-hidden />
            </span>
            <p className="text-sm font-medium text-slate-500">
              Distinct issue types
            </p>
          </div>
          <p className="mt-4 text-3xl font-extrabold text-brand-950">
            {stats.issues.length}
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-brand-950">
            Reported issues
          </h2>
          {stats.issues.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No data yet.</p>
          ) : (
            <div className="mt-4 space-y-4">
              {stats.issues.map((issue) => (
                <BarRow key={issue.label} label={issue.label} count={issue.count} max={maxIssue} />
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-brand-950">
            <Globe2 className="size-5 text-slate-400" aria-hidden />
            Countries
          </h2>
          {stats.countries.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No data yet.</p>
          ) : (
            <div className="mt-4 space-y-4">
              {stats.countries.slice(0, 10).map((country) => (
                <BarRow key={country.label} label={country.label} count={country.count} max={maxCountry} />
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-brand-950">
            Service types
          </h2>
          {stats.serviceTypes.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No data yet.</p>
          ) : (
            <div className="mt-4 space-y-4">
              {stats.serviceTypes.map((service) => (
                <BarRow key={service.label} label={service.label} count={service.count} max={maxService} />
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-brand-950">
            Educational interests
          </h2>
          {stats.educationalInterests.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No data yet.</p>
          ) : (
            <div className="mt-4 flex flex-wrap gap-2">
              {stats.educationalInterests.map((interest) => (
                <span
                  key={interest.label}
                  className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-800"
                >
                  {interest.label} · {interest.count}
                </span>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function AdminOverviewPage() {
  return (
    <Suspense fallback={<OverviewSkeleton />}>
      <OverviewData />
    </Suspense>
  );
}
