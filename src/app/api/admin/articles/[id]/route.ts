import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { createServiceClient } from "@/lib/supabase/server";
import { verifyAdminSession } from "@/lib/admin-auth";
import { isValidCategory, isValidSlug, type ArticleStatus } from "@/lib/articles";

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

const ACTIONS = ["save", "submit", "publish", "archive", "restore"] as const;
type Action = (typeof ACTIONS)[number];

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

/** Enforces the editorial workflow: draft → review → published / archived. */
function transition(current: ArticleStatus, action: Action): ArticleStatus | null {
  switch (action) {
    case "save":
      return current;
    case "submit":
      return current === "draft" || current === "archived" ? "review" : null;
    case "publish":
      return current === "review" || current === "draft" ? "published" : null;
    case "archive":
      return current === "published" ? "archived" : null;
    case "restore":
      return current === "archived" || current === "review" ? "draft" : null;
    default:
      return null;
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await verifyAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;

  let input: ArticleInput;
  try {
    input = (await request.json()) as ArticleInput;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const action = ACTIONS.includes(input.action as Action)
    ? (input.action as Action)
    : "save";

  const title = cleanText(input.title, 300);
  const slug = cleanText(input.slug, 200).toLowerCase();
  const category = cleanText(input.category, 100);
  const content = typeof input.content === "string" ? input.content.trim() : "";

  if (!title) return NextResponse.json({ ok: false, error: "Title is required." }, { status: 400 });
  if (!isValidSlug(slug)) {
    return NextResponse.json(
      { ok: false, error: "URL slug may contain only lowercase letters, numbers and hyphens." },
      { status: 400 }
    );
  }
  if (!isValidCategory(category)) {
    return NextResponse.json({ ok: false, error: "Please select a valid category." }, { status: 400 });
  }
  if (!content) {
    return NextResponse.json({ ok: false, error: "Article content is required." }, { status: 400 });
  }

  const client = createServiceClient();

  const { data: current, error: loadError } = await client
    .from("articles")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (loadError || !current) {
    return NextResponse.json({ ok: false, error: "Article not found." }, { status: 404 });
  }

  const nextStatus = transition(current.status as ArticleStatus, action);
  if (nextStatus === null) {
    return NextResponse.json(
      { ok: false, error: "This status change is not allowed from the article's current status." },
      { status: 409 }
    );
  }

  const slugTaken = await client
    .from("articles")
    .select("id")
    .eq("slug", slug)
    .neq("id", id)
    .maybeSingle();
  if (slugTaken.data) {
    return NextResponse.json(
      { ok: false, error: "This URL slug is already in use. Choose a different one." },
      { status: 409 }
    );
  }

  const isFirstPublish = nextStatus === "published" && !current.published_at;
  const today = new Date().toISOString().slice(0, 10);

  const { error: updateError } = await client
    .from("articles")
    .update({
      title,
      slug,
      category,
      description: cleanText(input.description, 500) || null,
      author: cleanText(input.author, 200) || "RecoverIntel Editorial Team",
      seo_title: cleanText(input.seoTitle, 300) || null,
      meta_description: cleanText(input.metaDescription, 400) || null,
      sources: cleanSources(input.sources),
      content,
      status: nextStatus,
      published_at: isFirstPublish ? new Date().toISOString() : current.published_at,
      last_reviewed: nextStatus === "published" ? today : current.last_reviewed,
      version: Number(current.version) + 1,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (updateError) {
    return NextResponse.json({ ok: false, error: "Could not update the article." }, { status: 500 });
  }

  await client.from("article_versions").insert({
    article_id: id,
    version: Number(current.version) + 1,
    title,
    description: cleanText(input.description, 500) || null,
    content,
    author: cleanText(input.author, 200) || "RecoverIntel Editorial Team",
    sources: cleanSources(input.sources),
    editor_note: cleanText(input.editorNote, 500) || null,
  });

  revalidateTag("articles", "max");
  revalidateTag(`article:${slug}`, "max");
  if (current.slug !== slug) {
    revalidateTag(`article:${current.slug}`, "max");
  }

  return NextResponse.json({ ok: true, status: nextStatus, slug });
}
