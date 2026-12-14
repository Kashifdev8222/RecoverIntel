import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, RefreshCw, UserRound } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Callout } from "@/components/ui/Callout";
import { Breadcrumbs } from "@/components/knowledge/Breadcrumbs";
import { EmergencyBanner } from "@/components/knowledge/EmergencyBanner";
import { SourcesSection } from "@/components/knowledge/SourcesSection";
import { ArticleCard } from "@/components/knowledge/ArticleCard";
import { CategoryIcon } from "@/components/knowledge/CategoryIcon";
import {
  articles,
  getArticle,
  getRelatedArticles,
} from "@/data/articles";
import { getCategory } from "@/lib/knowledge";
import { formatDisplayDate } from "@/lib/utils";

type Props = {
  params: Promise<{ category: string; slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({
    category: article.category,
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const article = getArticle(slug);
  if (!article || article.category !== category) {
    return { title: "Article not found" };
  }
  return {
    title: article.title,
    description: article.description,
  };
}

const emergencyCategories = new Set([
  "fraud-awareness",
  "withdrawal-issues",
  "recovery-scam-prevention",
  "digital-security",
]);

export default async function ArticlePage({ params }: Props) {
  const { category: categorySlug, slug } = await params;
  const article = getArticle(slug);

  if (!article || article.category !== categorySlug) {
    notFound();
  }

  const category = getCategory(article.category);
  const related = getRelatedArticles(article);
  const Content = article.Content;

  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Knowledge Center", href: "/knowledge-center" },
            {
              label: category?.title ?? article.category,
              href: `/knowledge-center/${article.category}`,
            },
            { label: article.title },
          ]}
        />

        <Link
          href={`/knowledge-center/${article.category}`}
          className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-100"
        >
          <CategoryIcon slug={article.category} className="size-4" />
          {category?.title}
        </Link>

        <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-brand-950 sm:text-4xl">
          {article.title}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-slate-200 py-4 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <UserRound className="size-4 text-slate-400" aria-hidden />
            {article.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4 text-slate-400" aria-hidden />
            Published {formatDisplayDate(article.published)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <RefreshCw className="size-4 text-slate-400" aria-hidden />
            Last reviewed {formatDisplayDate(article.lastReviewed)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4 text-slate-400" aria-hidden />
            {article.readingMinutes} min read
          </span>
        </div>

        {emergencyCategories.has(article.category) && (
          <div className="mt-8">
            <EmergencyBanner />
          </div>
        )}

        <article className="mt-10">
          <Content />
        </article>

        <SourcesSection sources={article.sources} />

        <Callout variant="info" title="About this information" className="mt-8">
          RecoverIntel provides general educational information and does not
          assess individual investment opportunities, determine whether fraud
          has occurred in any specific case or provide financial, investment
          or legal advice. Always verify information independently through
          official sources.
        </Callout>

        {related.length > 0 && (
          <section className="mt-16 border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-extrabold tracking-tight text-brand-950">
              Continue reading
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((relatedArticle) => (
                <ArticleCard key={relatedArticle.slug} article={relatedArticle} />
              ))}
            </div>
          </section>
        )}
      </div>
    </Container>
  );
}
