import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { FileText, Plus, Search } from "lucide-react";
import { createServiceClient } from "@/lib/supabase/server";
import type { ArticleStatus } from "@/lib/articles";
import { getCategory } from "@/lib/knowledge";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Articles",
  robots: { index: false, follow: false },
};

type AdminArticleRow = {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  status: ArticleStatus;
  version: number;
  updated_at: string;
  published_at: string | null;
};

const statusStyles: Record<ArticleStatus, string> = {
  draft: "bg-slate-100 text-slate-600",
  review: "bg-amber-50 text-amber-700",
  published: "bg-teal-50 text-teal-700",
  archived: "bg-slate-100 text-slate-400",
};

function ArticlesSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-hidden>
      <div className="h-8 w-32 rounded-lg bg-slate-200" />
      <div className="h-80 rounded-2xl bg-slate-100" />
    </div>
  );
}

async function ArticlesData({
  status,
  q,
}: {
  status: string | undefined;
  q: string | undefined;
}) {
  await connection();

  const client = createServiceClient();
  let query = client
    .from("articles")
    .select("id, slug, title, category, author, status, version, updated_at, published_at")
    .order("updated_at", { ascending: false })
    .limit(200);

  if (status && status !== "all") {
    query = query.eq("status", status);
  }
  if (q && q.trim()) {
    query = query.or(`title.ilike.%${q.trim()}%,slug.ilike.%${q.trim()}%`);
  }

  const { data, error } = await query;

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">
        Could not load articles: {error.message}
      </div>
    );
  }

  const rows = (data ?? []) as AdminArticleRow[];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <th className="px-4 py-3 font-semibold">Title</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Version</th>
              <th className="px-4 py-3 font-semibold">Updated</th>
              <th className="px-4 py-3" aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
              >
                <td className="max-w-[320px] px-4 py-3">
                  <Link
                    href={`/admin/articles/${row.id}/edit`}
                    className="block truncate font-medium text-brand-950 hover:text-brand-800"
                  >
                    {row.title}
                  </Link>
                  <p className="truncate text-xs text-slate-400">/{row.slug}</p>
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {getCategory(row.category)?.title ?? row.category}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-xs font-semibold",
                      statusStyles[row.status]
                    )}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">v{row.version}</td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                  {new Date(row.updated_at).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/articles/${row.id}/edit`}
                    className="text-sm font-semibold text-teal-700 hover:text-teal-800"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                  No articles match.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default async function AdminArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const { status, q } = await searchParams;

  const filters: { value: string; label: string }[] = [
    { value: "all", label: "All" },
    { value: "draft", label: "Draft" },
    { value: "review", label: "In review" },
    { value: "published", label: "Published" },
    { value: "archived", label: "Archived" },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-brand-950">
            Articles
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Draft, review, publish and maintain the Knowledge Center.
          </p>
        </div>
        <Link
          href="/admin/articles/new"
          className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
        >
          <Plus className="size-4" aria-hidden />
          New Article
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
            aria-hidden
          />
          <input
            type="search"
            defaultValue={q ?? ""}
            name="q"
            form="article-filters"
            placeholder="Search title or slug…"
            className="rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {filters.map((filter) => (
            <Link
              key={filter.value}
              href={`/admin/articles?status=${filter.value}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                (status ?? "all") === filter.value
                  ? "border-brand-800 bg-brand-900 text-white"
                  : "border-slate-300 bg-white text-slate-600 hover:border-brand-300 hover:bg-brand-50"
              )}
            >
              {filter.label}
            </Link>
          ))}
        </div>
        <form id="article-filters" method="get" action="/admin/articles" className="hidden">
          <input type="hidden" name="status" value={status ?? "all"} />
          <button type="submit" aria-hidden tabIndex={-1} />
        </form>
      </div>

      <div className="mt-6">
        <Suspense fallback={<ArticlesSkeleton />}>
          <ArticlesData status={status} q={q} />
        </Suspense>
      </div>

      <p className="mt-6 flex items-start gap-2 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
        <FileText className="mt-0.5 size-4 shrink-0" aria-hidden />
        Publishing an article represents the editorial approval step and makes
        it live on the public site immediately. Archived articles are hidden
        from visitors but their URL history is preserved in version history.
      </p>
    </div>
  );
}
