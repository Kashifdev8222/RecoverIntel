"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, MailX } from "lucide-react";

export function UnsubscribeConfirm({ token }: { token: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleUnsubscribe = async () => {
    setState("busy");
    setError(null);
    try {
      const response = await fetch("/api/newsletter/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error ?? "Could not unsubscribe.");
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
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-500">
          <CheckCircle2 className="size-7" aria-hidden />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-brand-950">
          You have been unsubscribed
        </h1>
        <p className="mt-3 text-slate-600">
          You will no longer receive RecoverIntel educational emails. Our
          free educational resources remain available anytime without any
          account.
        </p>
        <p className="mt-6 text-sm text-slate-500">
          Still want to browse? The{" "}
          <Link
            href="/knowledge-center"
            className="font-semibold text-teal-700 underline underline-offset-2"
          >
            Knowledge Center
          </Link>{" "}
          is always open.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
      <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-500">
        <MailX className="size-7" aria-hidden />
      </span>
      <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-brand-950">
        Unsubscribe from educational updates
      </h1>
      <p className="mt-3 text-slate-600">
        Click the button below to stop receiving RecoverIntel emails.
      </p>

      {error && (
        <p
          className="mt-5 flex items-center justify-center gap-2 text-sm text-red-700"
          role="alert"
        >
          <AlertTriangle className="size-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleUnsubscribe}
        disabled={state === "busy"}
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800 disabled:opacity-50"
      >
        {state === "busy" ? "Unsubscribing…" : "Unsubscribe"}
      </button>
    </div>
  );
}
