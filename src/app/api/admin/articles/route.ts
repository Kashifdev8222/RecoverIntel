import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { createServiceClient } from "@/lib/supabase/server";
import { verifyAdminSession } from "@/lib/admin-auth";
import { isValidCategory, isValidSlug } from "@/lib/articles";

type ArticleInput = {
  title?: unknown;
  slug?: unknown;
  category?: unknown;
  description?: unknown;
  author?: unknown;
  seoTitle?: unknown;
  metaDescription?: unknown;
  sources?: unknown;
  content?: unknown;
  action?: unknown;
  editorNote?: unknown;
};

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function cleanSources(value: unknown): { label: string; url: string }[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (s): s is { label?: unknown; url?: unknown } =>
        typeof s === "object" && s !== null
    )
    .map((s) => ({
      label: cleanText(s.label, 200),
      url: cleanText(s.url, 500),
    }))
    .filter((s) => s.label !== "" && s.url !== "");
}

function validate(input: ArticleInput): { error: string } | { data: {
  title: string; slug: string; category: string; description: string;
  author: string; seoTitle: string; metaDescription: string;
  sources: { label: string; url: string }[]; content: string;
} } {
  const title = cleanText(input.title, 300);
  const slug = cleanText(input.slug, 200).toLowerCase();
  const category = cleanText(input.category, 100);
  const content = typeof input.content === "string" ? input.content.trim() : "";
  const author = cleanText(input.author, 200) || "RecoverIntel Editorial Team";

  if (!title) return { error: "Title is required." };
  if (!isValidSlug(slug)) {
    return { error: "URL slug may contain only lowercase letters, numbers and hyphens." };
  }
  if (!isValidCategory(category)) return { error: "Please select a valid category." };
  if (!content) return { error: "Article content is required." };

  return {
    data: {
      title,
      slug,
      category,
      description: cleanText(input.description, 500),
      author,
      seoTitle: cleanText(input.seoTitle, 300),
      metaDescription: cleanText(input.metaDescription, 400),
      sources: cleanSources(input.sources),
      content,
    },
  };
}

export async function POST(request: Request) {
  const session = await verifyAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  let input: ArticleInput;
  try {
    input = (await request.json()) as ArticleInput;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const validation = validate(input);
  if ("error" in validation) {
    return NextResponse.json({ ok: false, error: validation.error }, { status: 400 });
  }
  const data = validation.data;

  const action = input.action === "submit" ? "submit" : "save";

  const client = createServiceClient();

  const existing = await client
    .from("articles")
    .select("id")
    .eq("slug", data.slug)
    .maybeSingle();
  if (existing.data) {
    return NextResponse.json(
      { ok: false, error: "This URL slug is already in use. Choose a different one." },
      { status: 409 }
    );
  }

  const { data: created, error } = await client
    .from("articles")
    .insert({
      title: data.title,
      slug: data.slug,
      category: data.category,
      description: data.description || null,
      author: data.author,
      seo_title: data.seoTitle || null,
      meta_description: data.metaDescription || null,
      sources: data.sources,
      content: data.content,
      status: action === "submit" ? "review" : "draft",
      version: 1,
    })
    .select("id, slug")
    .single();

  if (error || !created) {
    return NextResponse.json({ ok: false, error: "Could not create the article." }, { status: 500 });
  }

  await client.from("article_versions").insert({
    article_id: created.id,
    version: 1,
    title: data.title,
    description: data.description || null,
    content: data.content,
    author: data.author,
    sources: data.sources,
    editor_note: cleanText(input.editorNote, 500) || null,
  });

  revalidateTag("articles", "max");
  revalidateTag(`article:${data.slug}`, "max");

  return NextResponse.json({ ok: true, id: created.id, slug: created.slug });
}
