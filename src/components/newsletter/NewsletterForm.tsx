"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Mail } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [websiteField, setWebsiteField] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setState("busy");
    setError(null);
    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, firstName, website_field: websiteField }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setState("error");
        return;
      }
      setState("done");
    } catch {
      setError("Could not reach the server. Please try again.");
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div
        className="flex items-start gap-3 rounded-xl border border-teal-500/30 bg-teal-500/10 p-4 text-sm text-teal-100"
        role="status"
      >
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-teal-300" aria-hidden />
        <p>
          Thank you! Please check your inbox — we&apos;ve sent a confirmation
          email. Your subscription starts once you click the confirmation
          button.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          required
          aria-label="Email address"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-teal-400 focus:outline-2 focus:outline-teal-500"
        />
        <input
          type="text"
          aria-label="First name (optional)"
          placeholder="First name (optional)"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="sm:w-44 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-teal-400 focus:outline-2 focus:outline-teal-500"
        />
        <button
          type="submit"
          disabled={state === "busy"}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-50"
        >
          <Mail className="size-4" aria-hidden />
          {state === "busy" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden>
        <label>
          Leave this field empty
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteField}
            onChange={(e) => setWebsiteField(e.target.value)}
          />
        </label>
      </div>

      {error && (
        <p
          className="flex items-center gap-2 text-sm text-red-300"
          role="alert"
        >
          <AlertTriangle className="size-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}

      <p className="text-xs leading-relaxed text-slate-400">
        Free educational updates only — never sales calls or product
        promotions. Unsubscribe any time. See our{" "}
        <Link
          href="/privacy-policy"
          className="font-semibold text-teal-300 underline underline-offset-2"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
