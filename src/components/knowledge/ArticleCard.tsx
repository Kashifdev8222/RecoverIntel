import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Article } from "@/lib/articles";
import { computeReadingMinutes } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/knowledge-center/${article.category}/${article.slug}`}
      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5"
    >
      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
        <Clock className="size-3.5" aria-hidden />
        <span>{computeReadingMinutes(article.content)} min read</span>
      </div>
      <h3 className="mt-3 text-lg font-bold leading-snug text-brand-950 transition-colors group-hover:text-brand-800">
        {article.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
        {article.description}
      </p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
        Read article
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </span>
    </Link>
  );
}
