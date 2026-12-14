import { ExternalLink, Landmark } from "lucide-react";
import type { ArticleSource } from "@/data/articles";

export function SourcesSection({ sources }: { sources: ArticleSource[] }) {
  return (
    <section
      className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6"
      aria-label="Official sources"
    >
      <h2 className="flex items-center gap-2 text-lg font-bold text-brand-950">
        <Landmark className="size-5 text-brand-700" aria-hidden />
        Official sources &amp; further information
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        These recognized organizations publish official information relevant
        to this topic. RecoverIntel is not affiliated with any of them.
      </p>
      <ul className="mt-4 space-y-2">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 underline underline-offset-2 transition-colors hover:text-teal-800"
            >
              {source.label}
              <ExternalLink className="size-3.5" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
