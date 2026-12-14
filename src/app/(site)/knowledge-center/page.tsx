import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryIcon } from "@/components/knowledge/CategoryIcon";
import { ArticleCard } from "@/components/knowledge/ArticleCard";
import {
  computeReadingMinutes,
  getPublishedArticles,
  pickArticlesBySlugs,
} from "@/lib/articles";
import { categories } from "@/lib/knowledge";
import { formatDisplayDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Knowledge Center",
  description:
    "Free educational articles on investment fraud awareness, trading platform withdrawal issues, recovery scam prevention, broker verification, digital security and financial education.",
};

const featuredSlugs = [
  "how-to-recognize-an-online-investment-scam",
  "recovery-scams-what-you-need-to-know",
  "how-to-verify-an-online-broker-or-financial-service-provider",
];

export default async function KnowledgeCenterPage() {
  const articles = await getPublishedArticles();
  const featured = pickArticlesBySlugs(articles, featuredSlugs);

  return (
    <>
      <section className="bg-brand-950">
        <Container className="py-20 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-1.5 text-sm font-medium text-teal-300">
            <BookOpen className="size-4" aria-hidden />
            Free educational library
          </p>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Knowledge Center
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Practical, independent guides to help you recognize financial
            risks, understand what may have happened and protect yourself from
            further harm. All articles are free and require no registration.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton href="/safety-center/assessment" variant="primary" size="lg">
              Take the Free Safety Assessment
            </LinkButton>
            <LinkButton href="/official-resources" variant="outline" size="lg">
              Official Resources
            </LinkButton>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Six categories"
            title="Explore by topic"
            description="Each category contains dedicated educational articles written in plain language."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const count = articles.filter(
                (a) => a.category === category.slug
              ).length;
              return (
                <Link
                  key={category.slug}
                  href={`/knowledge-center/${category.slug}`}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-teal-50 group-hover:text-teal-700">
                    <CategoryIcon slug={category.slug} className="size-6" />
                  </span>
                  <h2 className="mt-4 text-lg font-bold text-brand-950">
                    {category.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-teal-700">
                    {category.tagline}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                    {count} {count === 1 ? "article" : "articles"}
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-20">
        <Container>
          <SectionHeading
            eyebrow="Start here"
            title="Three guides we recommend first"
            description="These articles cover the essentials: recognizing scams, understanding recovery fraud and verifying companies."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featured.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="All articles"
            title="The complete library"
            description="Every published article, organized by category — with more planned over the coming months."
          />
          <div className="mx-auto mt-12 max-w-4xl space-y-10">
            {categories.map((category) => {
              const categoryArticles = articles.filter(
                (a) => a.category === category.slug
              );
              if (categoryArticles.length === 0) return null;
              return (
                <div key={category.slug}>
                  <Link
                    href={`/knowledge-center/${category.slug}`}
                    className="group inline-flex items-center gap-2 text-lg font-bold text-brand-950 hover:text-brand-800"
                  >
                    <CategoryIcon
                      slug={category.slug}
                      className="size-5 text-teal-700"
                    />
                    {category.title}
                    <ArrowRight
                      className="size-4 text-teal-700 transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                  <ul className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
                    {categoryArticles.map((article) => (
                      <li key={article.slug}>
                        <Link
                          href={`/knowledge-center/${article.category}/${article.slug}`}
                          className="flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-slate-50"
                        >
                          <span>
                            <span className="block font-medium text-brand-950">
                              {article.title}
                            </span>
                            <span className="mt-0.5 block text-sm text-slate-500">
                              {computeReadingMinutes(article.content)} min read
                              {article.lastReviewed
                                ? ` · Reviewed ${formatDisplayDate(article.lastReviewed)}`
                                : ""}
                            </span>
                          </span>
                          <ArrowRight
                            className="size-4 shrink-0 text-slate-400"
                            aria-hidden
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
