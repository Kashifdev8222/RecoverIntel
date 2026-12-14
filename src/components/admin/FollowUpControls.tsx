"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const options = [
  { value: "none", label: "No follow-up" },
  { value: "pending", label: "Follow-up pending" },
  { value: "contacted", label: "Contacted" },
  { value: "closed", label: "Closed" },
];

export function FollowUpControls({
  submissionId,
  contactPermission,
  initialStatus,
  initialNotes,
}: {
  submissionId: string;
  contactPermission: boolean;
  initialStatus: string;
  initialNotes: string | null;
}) {
  const [status, setStatus] = useState(initialStatus);
  const [notes, setNotes] = useState(initialNotes ?? "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const save = async (nextStatus: string) => {
    setBusy(true);
    setMessage(null);
    try {
      const response = await fetch(`/api/admin/submissions/${submissionId}/followup`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus, notes }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setMessage(data.error ?? "Could not save.");
      } else {
        setStatus(nextStatus);
        setMessage("Saved.");
      }
    } catch {
      setMessage("Could not reach the server.");
    } finally {
      setBusy(false);
    }
  };

  if (!contactPermission) {
    return (
      <p className="text-xs text-slate-500">
        The submitter did not grant research contact permission — no follow-up
        is permitted for this submission.
      </p>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            disabled={busy}
            onClick={() => save(option.value)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors disabled:opacity-50",
              status === option.value
                ? "border-teal-600 bg-teal-600 text-white"
                : "border-slate-300 bg-white text-slate-600 hover:border-brand-300 hover:bg-brand-50"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
      <textarea
        aria-label="Follow-up notes"
        rows={3}
        placeholder="Research follow-up notes (never sales notes)…"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="mt-3 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
      />
      <button
        type="button"
        disabled={busy}
        onClick={() => save(status)}
        className="mt-2 inline-flex items-center gap-2 rounded-lg bg-brand-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-800 disabled:opacity-50"
      >
        <CheckCircle2 className="size-4" aria-hidden />
        Save notes
      </button>
      {message && (
        <p className="mt-2 text-sm font-medium text-teal-700" role="status">
          {message}
        </p>
      )}
    </div>
  );
}
