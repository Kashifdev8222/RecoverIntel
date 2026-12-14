"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Search, SearchX } from "lucide-react";
import { faqCategories } from "@/data/faqs";
import { Container } from "@/components/ui/Container";

export function FaqSection() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!q) return faqCategories;
    return faqCategories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            item.q.toLowerCase().includes(q) ||
            item.a.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [q]);

  const totalMatches = filtered.reduce((n, c) => n + c.items.length, 0);
  const totalItems = faqCategories.reduce((n, c) => n + c.items.length, 0);

  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
          Frequently Asked Questions
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
          Searchable answers to common questions
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          {totalItems} answers about RecoverIntel, financial fraud, recovery
          scams, consumer research and financial education.
        </p>

        <div className="relative mt-8">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions and answers…"
            aria-label="Search frequently asked questions"
            className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
          />
        </div>

        {q && (
          <p className="mt-3 text-sm text-slate-500" role="status">
            {totalMatches} {totalMatches === 1 ? "answer" : "answers"} found for
            “{query.trim()}”
          </p>
        )}

        {filtered.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
            <SearchX className="mx-auto size-10 text-slate-400" aria-hidden />
            <p className="mt-4 font-semibold text-brand-950">
              No answers found
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Try different keywords, or explore our{" "}
              <Link
                href="/knowledge-center"
                className="font-semibold text-teal-700 underline underline-offset-2"
              >
                Knowledge Center
              </Link>{" "}
              for in-depth guides.
            </p>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {filtered.map((cat) => (
              <section key={cat.category} aria-label={cat.category}>
                <h2 className="text-lg font-bold uppercase tracking-wider text-brand-950">
                  {cat.category}
                </h2>
                <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
                  {cat.items.map((item) => (
                    <details key={item.q} className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-slate-800 hover:bg-slate-50">
                        <span className="font-medium">{item.q}</span>
                        <ChevronDown
                          className="size-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
                          aria-hidden
                        />
                      </summary>
                      <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </Container>
  );
}
