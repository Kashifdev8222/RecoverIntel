"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { ProgressBar } from "@/components/tools/ProgressBar";
import { Callout } from "@/components/ui/Callout";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "recoverintel-verification-checklist";

const checklistItems = [
  "I have identified the company's full legal name.",
  "I have independently verified its corporate registration.",
  "I have checked whether financial regulatory authorization is required.",
  "I have verified any claimed regulatory authorization.",
  "I have checked for official regulatory warnings.",
  "I understand the product or service being offered.",
  "I understand all fees and contractual conditions.",
  "I have independently verified the payment recipient.",
  "I understand the financial risks.",
  "I have not been pressured into making an immediate decision.",
  "I have not provided remote access or private financial credentials.",
  "I have taken sufficient time to make an independent decision.",
];

const defaults = () => Array(checklistItems.length).fill(false) as boolean[];

export function VerificationChecklist() {
  const [checked, setChecked] = useState<boolean[]>(defaults);

  // Load saved progress from this browser only (client-side; never transmitted).
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === checklistItems.length) {
          // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time localStorage hydration on mount
          setChecked(parsed.map(Boolean));
        }
      }
    } catch {
      // Ignore corrupt/unavailable storage.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // Storage may be unavailable (private mode); progress simply won't persist.
    }
  }, [checked, hydrated]);

  const completedCount = checked.filter(Boolean).length;
  const allDone = completedCount === checklistItems.length;

  const toggle = (index: number) =>
    setChecked((c) => c.map((v, i) => (i === index ? !v : v)));

  const reset = () => setChecked(defaults());

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-brand-950">
          Before You Make a Financial Commitment
        </h2>
        <p className="mt-3 text-slate-600">
          Work through each check independently — using official registers and
          sources, not information supplied by the company.
        </p>

        <div className="mt-6">
          <ProgressBar
            value={completedCount}
            max={checklistItems.length}
            label="Checks completed"
          />
        </div>

        {allDone && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-teal-200 bg-teal-50 p-5">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-teal-600" aria-hidden />
            <div>
              <p className="font-semibold text-teal-900">
                All 12 checks completed
              </p>
              <p className="mt-1 text-sm leading-relaxed text-teal-800">
                Completing every check is a strong start — but it does not
                certify that a company or investment is safe. If anything is
                unclear, obtain independent professional assistance before
                proceeding.
              </p>
            </div>
          </div>
        )}

        <ul className="mt-6 space-y-2.5">
          {checklistItems.map((item, index) => {
            const isChecked = checked[index];
            return (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-pressed={isChecked}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-all",
                    isChecked
                      ? "border-teal-300 bg-teal-50/50"
                      : "border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50/50"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
                      isChecked
                        ? "border-teal-600 bg-teal-600 text-white"
                        : "border-slate-300 bg-white text-transparent"
                    )}
                  >
                    <CheckCircle2 className="size-3.5" />
                  </span>
                  <span
                    className={cn(
                      "leading-relaxed",
                      isChecked
                        ? "text-slate-500 line-through decoration-teal-400"
                        : "text-slate-700"
                    )}
                  >
                    {item}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <Callout variant="info" title="A checklist is not a certification" className="mt-8">
          Completing this checklist does not certify that a company or
          investment is safe. It is an educational tool to support your own
          independent research.
        </Callout>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
          >
            <RotateCcw className="size-4" aria-hidden />
            Reset checklist
          </button>
          <p className="text-xs text-slate-500">
            Your progress is saved only in this browser on this device.
          </p>
        </div>

        <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
          Want step-by-step guidance? Read{" "}
          <Link
            href="/knowledge-center/broker-verification/how-to-verify-an-online-broker-or-financial-service-provider"
            className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800"
          >
            How to Verify an Online Broker or Financial Service Provider
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
