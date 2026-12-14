"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { ProgressBar } from "@/components/tools/ProgressBar";
import { cn } from "@/lib/utils";

type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

const quizQuestions: QuizQuestion[] = [
  {
    question:
      "Someone promises to recover your lost funds if you pay an advance release fee. What should you do?",
    options: [
      "Pay immediately",
      "Independently verify the claim before taking any action",
      "Provide access to your bank account",
    ],
    correctIndex: 1,
    explanation:
      "Advance-fee demands are a classic recovery-scam warning sign. Never pay simply because funds have been promised — verify the claim and the organization independently first.",
  },
  {
    question:
      "A company is registered with Companies House. Does this prove it is authorized to manage investments?",
    options: [
      "Yes",
      "No",
      "Only if it has a professional website",
    ],
    correctIndex: 1,
    explanation:
      "Corporate registration and regulatory authorization are different things. Registration establishes certain legal information about a company but does not authorize it to provide regulated financial services.",
  },
  {
    question:
      "A trading dashboard displays significant profits. Does this guarantee the funds are available?",
    options: ["Yes", "No", "Only when AI software is involved"],
    correctIndex: 1,
    explanation:
      "Online dashboards, screenshots and account balances can be manipulated. A displayed balance does not independently establish that genuine trading took place or that funds are available for withdrawal.",
  },
  {
    question:
      "Someone asks for your cryptocurrency recovery phrase. What should you do?",
    options: ["Provide it", "Provide only half", "Never disclose it"],
    correctIndex: 2,
    explanation:
      "Anyone who obtains your recovery phrase or private key may gain control of the associated assets. No legitimate process ever requires you to share it.",
  },
  {
    question:
      "A representative guarantees that automated trading will recover your previous losses. Is this reliable?",
    options: ["Yes", "No", "Only if the software is expensive"],
    correctIndex: 1,
    explanation:
      "No trading system, investment platform or software product can guarantee the recovery of previous losses. Automation does not remove financial risk.",
  },
  {
    question:
      "How should you verify a caller claiming to represent a financial regulator?",
    options: [
      "Use the number supplied by the caller",
      "Trust their documents",
      "Find the regulator's official contact details independently",
    ],
    correctIndex: 2,
    explanation:
      "Fraudsters impersonate regulators and provide their own numbers and documents. Always locate the organization's official contact details independently and confirm whether the communication is genuine.",
  },
];

export function AwarenessQuiz() {
  const [current, setCurrent] = useState(0);
  const [selections, setSelections] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);

  const score = quizQuestions.filter(
    (q, i) => selections[i] === q.correctIndex
  ).length;

  const restart = () => {
    setCurrent(0);
    setSelections({});
    setChecked(false);
  };

  if (checked) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            Your quiz results
          </p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-brand-950">
            You scored {score} out of {quizQuestions.length}
          </h2>
          <p className="mt-2 text-slate-600">
            {score === quizQuestions.length
              ? "Perfect score — you recognize the most common financial fraud warning signs."
              : score >= 4
                ? "Good awareness — review the questions you missed below to close the remaining gaps."
                : "Reviewing the explanations below will help you recognize these warning signs in the future."}
          </p>

          <div className="mt-8 space-y-5">
            {quizQuestions.map((q, i) => {
              const correct = selections[i] === q.correctIndex;
              return (
                <div
                  key={i}
                  className={cn(
                    "rounded-xl border p-5",
                    correct
                      ? "border-teal-200 bg-teal-50"
                      : "border-red-200 bg-red-50"
                  )}
                >
                  <p className="flex items-start gap-2 font-semibold text-slate-800">
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-teal-600" aria-hidden />
                    ) : (
                      <XCircle className="mt-0.5 size-5 shrink-0 text-red-600" aria-hidden />
                    )}
                    {i + 1}. {q.question}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
              <RotateCcw className="size-4" aria-hidden />
              Retake quiz
            </button>
            <Link
              href="/knowledge-center/fraud-awareness/how-to-recognize-an-online-investment-scam"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-300 bg-white px-5 py-2.5 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-50"
            >
              Read the full warning-signs article
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const q = quizQuestions[current];

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-8">
        <ProgressBar
          value={current + (selections[current] !== undefined ? 1 : 0)}
          max={quizQuestions.length}
          label="Quiz progress"
        />

        <h2 className="mt-8 text-xl font-bold leading-snug text-brand-950">
          {current + 1}. {q.question}
        </h2>

        <div className="mt-6 space-y-3">
          {q.options.map((option, index) => {
            const selected = selections[current] === index;
            return (
              <button
                key={option}
                type="button"
                onClick={() =>
                  setSelections((s) => ({ ...s, [current]: index }))
                }
                aria-pressed={selected}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-left text-sm font-medium transition-all",
                  selected
                    ? "border-teal-600 bg-teal-50 text-teal-900"
                    : "border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50"
                )}
              >
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold",
                    selected
                      ? "border-teal-600 bg-teal-600 text-white"
                      : "border-slate-300 text-slate-400"
                  )}
                >
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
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

          {current < quizQuestions.length - 1 ? (
            <button
              type="button"
              onClick={() =>
                setCurrent((c) => Math.min(quizQuestions.length - 1, c + 1))
              }
              className="inline-flex items-center gap-2 rounded-lg bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
            >
              Next
              <ArrowRight className="size-4" aria-hidden />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setChecked(true)}
              disabled={!quizQuestions.every((_, i) => selections[i] !== undefined)}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:pointer-events-none disabled:opacity-40"
            >
              Check My Answers
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
