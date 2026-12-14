import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ArticleForm } from "@/components/admin/ArticleForm";

export const metadata: Metadata = {
  title: "New Article",
  robots: { index: false, follow: false },
};

export default function NewArticlePage() {
  return (
    <div>
      <Link
        href="/admin/articles"
        className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to articles
      </Link>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-brand-950">
        New Article
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        Save as draft first — articles go live only after review and approval.
      </p>
      <div className="mt-8">
        <ArticleForm article={null} />
      </div>
    </div>
  );
}
