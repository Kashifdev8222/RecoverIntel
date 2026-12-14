import { cacheTag } from "next/cache";
import { createServiceClient } from "@/lib/supabase/server";
import type { CategorySlug } from "@/lib/knowledge";

export type ArticleSource = {
  label: string;
  url: string;
};

export type ArticleStatus = "draft" | "review" | "published" | "archived";

export type Article = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  category: string;
  content: string;
  author: string;
  status: ArticleStatus;
  seoTitle: string | null;
  metaDescription: string | null;
  sources: ArticleSource[];
  version: number;
  publishedAt: string | null;
  lastReviewed: string | null;
  updatedAt: string;
};

type ArticleRow = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  category: string;
  content: string;
  author: string;
  status: ArticleStatus;
  seo_title: string | null;
  meta_description: string | null;
  sources: ArticleSource[];
  version: number;
  published_at: string | null;
  last_reviewed: string | null;
  updated_at: string;
};

function mapRow(row: ArticleRow): Article {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    category: row.category,
    content: row.content,
    author: row.author,
    status: row.status,
    seoTitle: row.seo_title,
    metaDescription: row.meta_description,
    sources: Array.isArray(row.sources) ? row.sources : [],
    version: row.version,
    publishedAt: row.published_at,
    lastReviewed: row.last_reviewed,
    updatedAt: row.updated_at,
  };
}

export function computeReadingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round(words / 200));
}

/** All published articles, cached until an article cache tag is revalidated. */
export async function getPublishedArticles(): Promise<Article[]> {
  "use cache";
  cacheTag("articles");

  const client = createServiceClient();
  const { data, error } = await client
    .from("articles")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false });

  if (error) throw error;
  return ((data ?? []) as ArticleRow[]).map(mapRow);
}

/** A single published article by slug, cached per article. */
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  "use cache";
  cacheTag("articles", `article:${slug}`);

  const client = createServiceClient();
  const { data, error } = await client
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  return data ? mapRow(data as ArticleRow) : null;
}

/** Related published articles: same category first, then others. */
export function getRelatedArticles(
  article: Article,
  all: Article[],
  count = 3
): Article[] {
  const sameCategory = all.filter(
    (a) => a.category === article.category && a.slug !== article.slug
  );
  const others = all.filter(
    (a) => a.category !== article.category && a.slug !== article.slug
  );
  return [...sameCategory, ...others].slice(0, count);
}

/** Slug → article map for the hub's curated "start here" list. */
export function pickArticlesBySlugs(
  all: Article[],
  slugs: string[]
): Article[] {
  return slugs
    .map((slug) => all.find((a) => a.slug === slug))
    .filter((a): a is Article => Boolean(a));
}

/** Validates an editable slug. */
export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug);
}

export function isValidCategory(category: string): category is CategorySlug {
  const valid: string[] = [
    "fraud-awareness",
    "withdrawal-issues",
    "recovery-scam-prevention",
    "broker-verification",
    "digital-security",
    "financial-education",
  ];
  return valid.includes(category);
}
