import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/knowledge/Breadcrumbs";
import { ArticleCard } from "@/components/knowledge/ArticleCard";
import { CategoryIcon } from "@/components/knowledge/CategoryIcon";
import { getPublishedArticles } from "@/lib/articles";
import { categories, getCategory } from "@/lib/knowledge";

type Props = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) {
    return { title: "Category not found" };
  }
  return {
    title: category.seoTitle,
    description: `${category.tagline} ${category.description}`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) {
    notFound();
  }

  const allArticles = await getPublishedArticles();
  const categoryArticles = allArticles.filter((a) => a.category === category.slug);
  const otherCategories = categories.filter((c) => c.slug !== category.slug);

  return (
    <Container className="py-16">
      <div className="mx-auto max-w-5xl">
        <Breadcrumbs
          items={[
            { label: "Knowledge Center", href: "/knowledge-center" },
            { label: category.title },
          ]}
        />

        <div className="max-w-3xl">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
            <CategoryIcon slug={category.slug} className="size-7" />
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-brand-950">
            {category.title}
          </h1>
          <p className="mt-3 text-xl font-semibold text-teal-700">
            {category.tagline}
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            {category.description}
          </p>
        </div>

        {categoryArticles.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {categoryArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <p className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-600">
            Articles for this category are being prepared and will be
            published soon.
          </p>
        )}

        <div className="mt-16 border-t border-slate-200 pt-10">
          <h2 className="text-lg font-bold text-brand-950">
            Explore other categories
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                href={`/knowledge-center/${other.slug}`}
                className="group inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800"
              >
                <CategoryIcon slug={other.slug} className="size-4 text-teal-700" />
                {other.title}
                <ArrowRight
                  className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                  aria-hidden
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
