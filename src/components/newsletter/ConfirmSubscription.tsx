"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, MailCheck } from "lucide-react";

export function ConfirmSubscription({ token }: { token: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    setState("busy");
    setError(null);
    try {
      const response = await fetch("/api/newsletter/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error ?? "Could not confirm your subscription.");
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
      <div className="rounded-2xl border border-teal-200 bg-white p-8 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
          <CheckCircle2 className="size-7" aria-hidden />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-brand-950">
          Subscription confirmed
        </h1>
        <p className="mt-3 text-slate-600">
          Welcome aboard! Your first educational email is on its way — check
          your inbox (and spam folder, just in case).
        </p>
        <p className="mt-6 text-sm text-slate-500">
          While you wait, explore the{" "}
          <Link
            href="/knowledge-center"
            className="font-semibold text-teal-700 underline underline-offset-2"
          >
            Knowledge Center
          </Link>{" "}
          — everything is free and available right now.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
      <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
        <MailCheck className="size-7" aria-hidden />
      </span>
      <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-brand-950">
        Confirm your subscription
      </h1>
      <p className="mt-3 text-slate-600">
        Click the button below to start receiving free RecoverIntel
        educational updates.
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
        onClick={handleConfirm}
        disabled={state === "busy"}
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-50"
      >
        {state === "busy" ? "Confirming…" : "Confirm Subscription"}
      </button>

      <p className="mt-5 text-xs text-slate-400">
        Didn&apos;t subscribe? You can safely ignore this page.
      </p>
    </div>
  );
}
