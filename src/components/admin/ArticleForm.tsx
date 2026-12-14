"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Eye,
  EyeOff,
  Plus,
  Send,
  Trash2,
} from "lucide-react";
import { categories } from "@/lib/knowledge";
import type { Article, ArticleStatus } from "@/lib/articles";
import { cn } from "@/lib/utils";

type SourceRow = { label: string; url: string };

export type ArticleFormValues = {
  title: string;
  slug: string;
  category: string;
  description: string;
  author: string;
  seoTitle: string;
  metaDescription: string;
  sources: SourceRow[];
  content: string;
};

const emptyValues: ArticleFormValues = {
  title: "",
  slug: "",
  category: "",
  description: "",
  author: "RecoverIntel Editorial Team",
  seoTitle: "",
  metaDescription: "",
  sources: [],
  content: "",
};

function valuesFromArticle(article: Article): ArticleFormValues {
  return {
    title: article.title,
    slug: article.slug,
    category: article.category,
    description: article.description ?? "",
    author: article.author,
    seoTitle: article.seoTitle ?? "",
    metaDescription: article.metaDescription ?? "",
    sources: article.sources,
    content: article.content,
  };
}

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:outline-2 focus:outline-brand-500";

const labelClass = "block text-sm font-semibold text-slate-700";

export function ArticleForm({
  article,
}: {
  article: Article | null;
}) {
  const router = useRouter();
  const [values, setValues] = useState<ArticleFormValues>(
    article ? valuesFromArticle(article) : emptyValues
  );
  const [editorNote, setEditorNote] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [slugTouched, setSlugTouched] = useState(Boolean(article));
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const set = <K extends keyof ArticleFormValues>(
    key: K,
    value: ArticleFormValues[K]
  ) => setValues((v) => ({ ...v, [key]: value }));

  const updateSource = (index: number, field: keyof SourceRow, value: string) =>
    setValues((v) => ({
      ...v,
      sources: v.sources.map((s, i) =>
        i === index ? { ...s, [field]: value } : s
      ),
    }));

  const submit = async (action: string, label: string) => {
    setError(null);
    setBusy(label);
    try {
      const url = article ? `/api/admin/articles/${article.id}` : "/api/admin/articles";
      const response = await fetch(url, {
        method: article ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, action, editorNote }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error ?? "Something went wrong.");
        setBusy(null);
        return;
      }
      router.push("/admin/articles");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
      setBusy(null);
    }
  };

  const status: ArticleStatus | "new" = article ? article.status : "new";

  const actionButtons: { action: string; label: string; className: string }[] =
    (() => {
      switch (status) {
        case "new":
          return [
            { action: "save", label: "Save as Draft", className: "bg-brand-900 hover:bg-brand-800" },
            { action: "submit", label: "Submit for Review", className: "bg-teal-600 hover:bg-teal-700" },
          ];
        case "draft":
          return [
            { action: "save", label: "Save Draft", className: "bg-brand-900 hover:bg-brand-800" },
            { action: "submit", label: "Submit for Review", className: "bg-teal-600 hover:bg-teal-700" },
          ];
        case "review":
          return [
            { action: "save", label: "Save Changes", className: "bg-brand-900 hover:bg-brand-800" },
            { action: "publish", label: "Approve & Publish", className: "bg-teal-600 hover:bg-teal-700" },
            { action: "restore", label: "Send Back to Draft", className: "bg-slate-600 hover:bg-slate-700" },
          ];
        case "published":
          return [
            { action: "save", label: "Save Changes", className: "bg-brand-900 hover:bg-brand-800" },
            { action: "archive", label: "Archive Article", className: "bg-slate-600 hover:bg-slate-700" },
          ];
        case "archived":
          return [
            { action: "save", label: "Save Changes", className: "bg-brand-900 hover:bg-brand-800" },
            { action: "restore", label: "Restore to Draft", className: "bg-teal-600 hover:bg-teal-700" },
          ];
        default:
          return [];
      }
    })();

  return (
    <div className="space-y-6">
      {error && (
        <div
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          role="alert"
        >
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {error}
        </div>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-brand-950">Article details</h2>
          <span
            className={cn(
              "rounded-full px-3 py-1 text-xs font-semibold",
              status === "published" && "bg-teal-50 text-teal-700",
              status === "review" && "bg-amber-50 text-amber-700",
              status === "draft" && "bg-slate-100 text-slate-600",
              status === "archived" && "bg-slate-100 text-slate-500",
              status === "new" && "bg-brand-50 text-brand-700"
            )}
          >
            {status === "new" ? "New article" : `Status: ${status}`}
          </span>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="title" className={labelClass}>
              Title <span className="text-red-600">*</span>
            </label>
            <input
              id="title"
              type="text"
              value={values.title}
              onChange={(e) => {
                set("title", e.target.value);
                if (!slugTouched) set("slug", slugify(e.target.value));
              }}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="slug" className={labelClass}>
              URL slug <span className="text-red-600">*</span>
            </label>
            <input
              id="slug"
              type="text"
              value={values.slug}
              onChange={(e) => {
                setSlugTouched(true);
                set("slug", e.target.value);
              }}
              className={inputClass}
            />
            <p className="mt-1.5 text-xs text-slate-500">
              Live URL: /knowledge-center/{values.category || "category"}/
              {values.slug || "…"}
            </p>
          </div>

          <div>
            <label htmlFor="category" className={labelClass}>
              Category <span className="text-red-600">*</span>
            </label>
            <select
              id="category"
              value={values.category}
              onChange={(e) => set("category", e.target.value)}
              className={inputClass}
            >
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="author" className={labelClass}>
              Author
            </label>
            <input
              id="author"
              type="text"
              value={values.author}
              onChange={(e) => set("author", e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="seoTitle" className={labelClass}>
              SEO title (optional)
            </label>
            <input
              id="seoTitle"
              type="text"
              value={values.seoTitle}
              onChange={(e) => set("seoTitle", e.target.value)}
              placeholder="Defaults to the article title"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="description" className={labelClass}>
              Introduction / summary
            </label>
            <textarea
              id="description"
              rows={2}
              value={values.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Shown on cards and in search results"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="metaDescription" className={labelClass}>
              Meta description (optional)
            </label>
            <input
              id="metaDescription"
              type="text"
              value={values.metaDescription}
              onChange={(e) => set("metaDescription", e.target.value)}
              placeholder="Defaults to the introduction"
              className={inputClass}
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-brand-950">Official sources</h2>
        <p className="mt-1 text-sm text-slate-500">
          Recognized organizations referenced by this article. Shown in the
          &quot;Official sources&quot; section on the published page.
        </p>
        <div className="mt-4 space-y-3">
          {values.sources.map((source, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                aria-label={`Source ${index + 1} label`}
                placeholder="Organization name"
                value={source.label}
                onChange={(e) => updateSource(index, "label", e.target.value)}
                className={cn(inputClass, "mt-0 flex-1")}
              />
              <input
                type="text"
                aria-label={`Source ${index + 1} URL`}
                placeholder="https://…"
                value={source.url}
                onChange={(e) => updateSource(index, "url", e.target.value)}
                className={cn(inputClass, "mt-0 flex-1")}
              />
              <button
                type="button"
                onClick={() =>
                  setValues((v) => ({
                    ...v,
                    sources: v.sources.filter((_, i) => i !== index),
                  }))
                }
                aria-label={`Remove source ${index + 1}`}
                className="rounded-lg border border-slate-200 px-3 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="size-4" aria-hidden />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setValues((v) => ({
                ...v,
                sources: [...v.sources, { label: "", url: "" }],
              }))
            }
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <Plus className="size-4" aria-hidden />
            Add source
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-brand-950">
            Content (Markdown) <span className="text-red-600">*</span>
          </h2>
          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            {showPreview ? (
              <EyeOff className="size-4" aria-hidden />
            ) : (
              <Eye className="size-4" aria-hidden />
            )}
            {showPreview ? "Back to editing" : "Preview"}
          </button>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          Use <code className="rounded bg-slate-100 px-1">## Heading</code>,{" "}
          <code className="rounded bg-slate-100 px-1">- list item</code> and{" "}
          <code className="rounded bg-slate-100 px-1">**bold**</code>. Plain
          markdown only — raw HTML is stripped on the public page.
        </p>
        {showPreview ? (
          <div className="mt-4 min-h-[300px] rounded-lg border border-slate-200 bg-slate-50 p-5">
            {values.content ? (
              <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                {values.content}
              </div>
            ) : (
              <p className="text-sm text-slate-400">Nothing to preview yet.</p>
            )}
          </div>
        ) : (
          <textarea
            aria-label="Article content (Markdown)"
            rows={18}
            value={values.content}
            onChange={(e) => set("content", e.target.value)}
            placeholder={"## First section\n\nWrite the article in markdown…"}
            className={cn(inputClass, "mt-4 font-mono text-[13px]")}
          />
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-brand-950">Save & workflow</h2>
        <label htmlFor="editorNote" className={cn(labelClass, "mt-3")}>
          Editor note (optional — recorded in version history)
        </label>
        <input
          id="editorNote"
          type="text"
          value={editorNote}
          onChange={(e) => setEditorNote(e.target.value)}
          placeholder="e.g. Updated sources, expanded section 3"
          className={inputClass}
        />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {actionButtons.map((button) => (
            <button
              key={button.action}
              type="button"
              onClick={() => submit(button.action, button.label)}
              disabled={busy !== null}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-colors disabled:opacity-50",
                button.className
              )}
            >
              <Send className="size-4" aria-hidden />
              {busy === button.label ? "Saving…" : button.label}
            </button>
          ))}
          <Link
            href="/admin/articles"
            className="inline-flex items-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Cancel
          </Link>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Workflow: Draft → Review → Published. Publishing represents the
          editorial approval step. Every save creates a new version in the
          article&apos;s history.
        </p>
      </section>
    </div>
  );
}
