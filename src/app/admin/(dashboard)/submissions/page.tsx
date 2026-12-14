import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { ChevronRight } from "lucide-react";
import { createServiceClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Research Submissions",
  robots: { index: false, follow: false },
};

const PAGE_SIZE = 50;

type SubmissionRow = {
  id: string;
  created_at: string;
  country: string;
  service_type: string;
  company_name: string;
  issues: string[];
  contact_permission: boolean;
};

function SubmissionsSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-hidden>
      <div className="h-8 w-40 rounded-lg bg-slate-200" />
      <div className="h-96 rounded-2xl bg-slate-100" />
    </div>
  );
}

async function SubmissionsData({ page }: { page: string | undefined }) {
  await connection();
  const pageIndex = Math.max(0, Number.parseInt(page ?? "0", 10) || 0);

  const client = createServiceClient();
  const { data, count, error } = await client
    .from("research_submissions")
    .select(
      "id, created_at, country, service_type, company_name, issues, contact_permission",
      { count: "exact" }
    )
    .order("created_at", { ascending: false })
    .range(pageIndex * PAGE_SIZE, (pageIndex + 1) * PAGE_SIZE - 1);

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">
        Could not load submissions: {error.message}
      </div>
    );
  }

  const rows = (data ?? []) as SubmissionRow[];
  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-brand-950">
            Submissions
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {total} {total === 1 ? "submission" : "submissions"} · newest first
          </p>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center gap-2 text-sm">
            <Link
              href={`/admin/submissions?page=${Math.max(0, pageIndex - 1)}`}
              aria-disabled={pageIndex === 0}
              className={
                pageIndex === 0
                  ? "pointer-events-none rounded-lg border border-slate-200 px-3 py-1.5 text-slate-400"
                  : "rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100"
              }
            >
              Previous
            </Link>
            <span className="text-slate-500">
              Page {pageIndex + 1} of {totalPages}
            </span>
            <Link
              href={`/admin/submissions?page=${Math.min(totalPages - 1, pageIndex + 1)}`}
              aria-disabled={pageIndex >= totalPages - 1}
              className={
                pageIndex >= totalPages - 1
                  ? "pointer-events-none rounded-lg border border-slate-200 px-3 py-1.5 text-slate-400"
                  : "rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100"
              }
            >
              Next
            </Link>
          </div>
        )}
      </div>

      {rows.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
          No submissions yet. They will appear here as they arrive.
        </div>
      ) : (
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Country</th>
                  <th className="px-4 py-3 font-semibold">Company</th>
                  <th className="px-4 py-3 font-semibold">Service type</th>
                  <th className="px-4 py-3 font-semibold">Issues</th>
                  <th className="px-4 py-3 font-semibold">Contact</th>
                  <th className="px-4 py-3" aria-label="View" />
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                  >
                    <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                      {new Date(row.created_at).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{row.country}</td>
                    <td className="max-w-[220px] truncate px-4 py-3 font-medium text-brand-950">
                      {row.company_name}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {row.service_type}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {row.issues.length > 0 ? row.issues.join(", ") : "—"}
                    </td>
                    <td className="px-4 py-3">
                      {row.contact_permission ? (
                        <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                          Yes
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">No</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/submissions/${row.id}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-800"
                      >
                        View
                        <ChevronRight className="size-4" aria-hidden />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default async function AdminSubmissionsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  return (
    <Suspense fallback={<SubmissionsSkeleton />}>
      <SubmissionsData page={page} />
    </Suspense>
  );
}
