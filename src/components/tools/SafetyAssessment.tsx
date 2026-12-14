"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, LockKeyhole, RotateCcw } from "lucide-react";
import { ProgressBar } from "@/components/tools/ProgressBar";
import { Callout } from "@/components/ui/Callout";
import { cn } from "@/lib/utils";

type Answer = "yes" | "no" | "not-sure";

type Question = {
  text: string;
  advice: string;
  articleHref?: string;
  articleLabel?: string;
};

const questions: Question[] = [
  {
    text: "Has someone contacted you unexpectedly about recovering previous financial losses?",
    advice:
      "Unexpected contact about recovering previous losses is a classic recovery-scam opening. Fraudulent operators often obtain details of past victims and use them to build trust. Always verify such claims independently.",
    articleHref:
      "/knowledge-center/recovery-scam-prevention/recovery-scams-what-you-need-to-know",
    articleLabel: "Recovery Scams: What You Need to Know",
  },
  {
    text: "Have you been promised guaranteed investment profits or guaranteed recovery?",
    advice:
      "No legitimate investment or service can guarantee profits or recovery. Every investment involves risk — treat guaranteed-return promises as a warning sign, not an opportunity.",
    articleHref:
      "/knowledge-center/fraud-awareness/how-to-recognize-an-online-investment-scam",
    articleLabel: "How to Recognize an Online Investment Scam",
  },
  {
    text: "Have you been asked to pay additional money before receiving existing funds?",
    advice:
      "Legitimate processes do not require mystery upfront payments to release funds. Do not pay an unexpected fee solely because someone promises it will release money — seek independent verification first.",
    articleHref:
      "/knowledge-center/withdrawal-issues/understanding-withdrawal-problems-with-online-trading-platforms",
    articleLabel: "Why Trading Platforms May Delay Withdrawals",
  },
  {
    text: "Has someone requested remote access to your computer or mobile device?",
    advice:
      "Never allow an unfamiliar individual to remotely access your devices. If access has already been granted, disconnect from the internet and seek help from a trusted professional.",
    articleHref:
      "/knowledge-center/digital-security/remote-access-fraud-protect-your-computer-and-mobile-device",
    articleLabel: "Remote-Access Fraud: Protect Your Computer and Mobile Device",
  },
  {
    text: "Have you been asked to provide passwords, wallet credentials or verification codes?",
    advice:
      "No legitimate person or organization needs your passwords, verification codes or wallet credentials. Anyone asking for them is trying to take control of your accounts or assets.",
    articleHref:
      "/knowledge-center/digital-security/cryptocurrency-fraud-and-digital-wallet-protection",
    articleLabel: "Cryptocurrency Fraud and Digital Wallet Protection",
  },
  {
    text: "Have you been pressured to make an immediate financial decision?",
    advice:
      "Pressure and artificial deadlines are manipulation techniques designed to stop you from thinking or researching. Never allow urgency to prevent you from conducting independent checks.",
  },
  {
    text: "Have you been asked to transfer money to an unfamiliar individual or company?",
    advice:
      "Understand exactly who receives your money before sending it. Transfers to unrelated companies, private individuals or unfamiliar wallets are a common warning sign.",
    articleHref:
      "/knowledge-center/broker-verification/how-to-verify-an-online-broker-or-financial-service-provider",
    articleLabel: "How to Verify an Online Broker or Financial Service Provider",
  },
  {
    text: "Have you experienced unexplained withdrawal restrictions?",
    advice:
      "Repeated withdrawal delays, unexplained restrictions and demands for additional payments may indicate serious problems. Do not assume that paying another fee will resolve the situation.",
    articleHref:
      "/knowledge-center/withdrawal-issues/understanding-withdrawal-problems-with-online-trading-platforms",
    articleLabel: "Why Trading Platforms May Delay Withdrawals",
  },
  {
    text: "Has someone suggested that a new investment can recover your previous losses?",
    advice:
      "No new trading system, investment platform or software product can guarantee the recovery of previous losses. This is a common repeat-fraud tactic targeting people who have already lost money.",
    articleHref:
      "/knowledge-center/recovery-scam-prevention/how-to-avoid-becoming-a-victim-of-financial-fraud-again",
    articleLabel: "How to Avoid Becoming a Victim of Financial Fraud Again",
  },
  {
    text: "Has someone discouraged you from contacting your bank, regulator or a trusted person?",
    advice:
      "Anyone who discourages you from talking to your bank, a regulator or a trusted person is trying to isolate you. Independent second opinions are exactly what fraudsters fear most.",
  },
];

const answers: { value: Answer; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "not-sure", label: "Not sure" },
];

function resultBand(yesCount: number) {
  if (yesCount === 0) {
    return {
      tone: "text-teal-700",
      title: "No warning signs selected",
      message:
        "Based on your answers, you have not selected any of the common warning signs. Keep the 10 Golden Rules in mind whenever you make a financial decision — awareness is your best protection.",
    };
  }
  if (yesCount <= 3) {
    return {
      tone: "text-amber-700",
      title: "A few warning signs",
      message:
        "You selected a small number of common warning signs. Review the guidance below for each one — even a single warning sign deserves independent verification before you take further action.",
    };
  }
  if (yesCount <= 7) {
    return {
      tone: "text-orange-700",
      title: "Several warning signs",
      message:
        "You selected several common warning signs. We recommend stopping further payments, contacting your bank through official channels and discussing the situation with a trusted person or qualified professional.",
    };
  }
  return {
    tone: "text-red-700",
    title: "Many warning signs",
    message:
      "You selected many common warning signs. Please stop further payments immediately, contact your bank or payment provider through official channels, secure your accounts and report through recognized official reporting channels.",
  };
}

export function SafetyAssessment() {
  const [current, setCurrent] = useState(0);
  const [responses, setResponses] = useState<Record<number, Answer>>({});
  const [finished, setFinished] = useState(false);

  const question = questions[current];
  const yesCount = questions.filter((_, i) => responses[i] === "yes").length;
  const answeredAll = questions.every((_, i) => responses[i] !== undefined);

  const restart = () => {
    setCurrent(0);
    setResponses({});
    setFinished(false);
  };

  if (finished) {
    const band = resultBand(yesCount);
    const flagged = questions
      .map((q, i) => ({ q, i }))
      .filter(({ i }) => responses[i] === "yes");

    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            Your educational results
          </p>
          <h2 className={cn("mt-3 text-2xl font-extrabold tracking-tight", band.tone)}>
            {band.title}
          </h2>
          <p className="mt-3 leading-relaxed text-slate-700">{band.message}</p>

          {flagged.length > 0 && (
            <div className="mt-8 space-y-6">
              <h3 className="text-lg font-bold text-brand-950">
                Guidance for the warning signs you selected
              </h3>
              {flagged.map(({ q, i }) => (
                <div
                  key={i}
                  className="rounded-xl border border-amber-200 bg-amber-50 p-5"
                >
                  <p className="font-semibold text-amber-950">{q.text}</p>
                  <p className="mt-2 text-sm leading-relaxed text-amber-900">
                    {q.advice}
                  </p>
                  {q.articleHref && q.articleLabel && (
                    <Link
                      href={q.articleHref}
                      className="mt-3 inline-block text-sm font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-800"
                    >
                      Read: {q.articleLabel}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          )}

          <Callout variant="info" title="This result is educational, not a determination" className="mt-8">
            This assessment helps you recognize common warning signs. It does
            not determine whether fraud has occurred, does not assess recovery
            eligibility and is not financial or legal advice.
          </Callout>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
              <RotateCcw className="size-4" aria-hidden />
              Restart assessment
            </button>
            <Link
              href="/safety-center"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-300 bg-white px-5 py-2.5 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-50"
            >
              Back to Safety Center
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-teal-50 px-3 py-1 text-teal-700">
            Free
          </span>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-teal-700">
            Anonymous
          </span>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-teal-700">
            Educational
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-slate-600">
            <LockKeyhole className="size-3" aria-hidden />
            Runs entirely in your browser
          </span>
        </div>

        <ProgressBar
          value={current + (responses[current] !== undefined ? 1 : 0)}
          max={questions.length}
          label="Assessment progress"
        />

        <h2 className="mt-8 text-xl font-bold leading-snug text-brand-950">
          {current + 1}. {question.text}
        </h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {answers.map((answer) => {
            const selected = responses[current] === answer.value;
            return (
              <button
                key={answer.value}
                type="button"
                onClick={() =>
                  setResponses((r) => ({ ...r, [current]: answer.value }))
                }
                aria-pressed={selected}
                className={cn(
                  "rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-all",
                  selected
                    ? "border-teal-600 bg-teal-50 text-teal-800"
                    : "border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50"
                )}
              >
                {answer.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6">
          <button
            type="button"
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={current === 0}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 disabled:pointer-events-none disabled:opacity-40"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Back
          </button>

          {current < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrent((c) => Math.min(questions.length - 1, c + 1))}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
              Next
              <ArrowRight className="size-4" aria-hidden />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFinished(true)}
              disabled={!answeredAll}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:pointer-events-none disabled:opacity-40"
            >
              View Educational Results
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
