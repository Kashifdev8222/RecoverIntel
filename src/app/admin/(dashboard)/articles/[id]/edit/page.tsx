import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { ArrowLeft, History } from "lucide-react";
import { createServiceClient } from "@/lib/supabase/server";
import type { Article } from "@/lib/articles";
import { ArticleForm } from "@/components/admin/ArticleForm";

export const metadata: Metadata = {
  title: "Edit Article",
  robots: { index: false, follow: false },
};

type VersionRow = {
  id: string;
  version: number;
  title: string;
  editor_note: string | null;
  created_at: string;
};

function EditSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-hidden>
      <div className="h-6 w-40 rounded-lg bg-slate-200" />
      <div className="h-96 rounded-2xl bg-slate-100" />
    </div>
  );
}

async function EditArticle({ id }: { id: string }) {
  await connection();

  const client = createServiceClient();
  const { data, error } = await client
    .from("articles")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) {
    notFound();
  }

  const article = data as unknown as Article;

  const { data: versions } = await client
    .from("article_versions")
    .select("id, version, title, editor_note, created_at")
    .eq("article_id", id)
    .order("version", { ascending: false })
    .limit(20);

  const versionRows = (versions ?? []) as VersionRow[];

  return (
    <div>
      <Link
        href="/admin/articles"
        className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to articles
      </Link>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold tracking-tight text-brand-950">
          Edit Article
        </h1>
        {article.status === "published" && (
          <Link
            href={`/knowledge-center/${article.category}/${article.slug}`}
            target="_blank"
            className="text-sm font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800"
          >
            View live page ↗
          </Link>
        )}
      </div>
      <div className="mt-8">
        <ArticleForm article={article} />
      </div>

      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold text-brand-950">
          <History className="size-5 text-slate-400" aria-hidden />
          Version history
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          The current version is v{article.version}. Every save creates a new
          version.
        </p>
        {versionRows.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">No versions recorded.</p>
        ) : (
          <ul className="mt-4 divide-y divide-slate-100">
            {versionRows.map((version) => (
              <li
                key={version.id}
                className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm"
              >
                <span className="font-medium text-brand-950">
                  v{version.version} — {version.title}
                </span>
                <span className="text-slate-500">
                  {new Date(version.created_at).toLocaleString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  {version.editor_note ? ` · “${version.editor_note}”` : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <Suspense fallback={<EditSkeleton />}>
      <EditArticle id={id} />
    </Suspense>
  );
}
