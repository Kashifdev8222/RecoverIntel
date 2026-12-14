import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Mail } from "lucide-react";
import { createServiceClient } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Email Log",
  robots: { index: false, follow: false },
};

type EmailLogRow = {
  id: string;
  recipient: string;
  subject: string;
  step: number | null;
  provider: string | null;
  status: string;
  error: string | null;
  created_at: string;
};

function EmailsSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-hidden>
      <div className="h-8 w-32 rounded-lg bg-slate-200" />
      <div className="h-80 rounded-2xl bg-slate-100" />
    </div>
  );
}

async function EmailsData() {
  await connection();

  const client = createServiceClient();
  const { data, error } = await client
    .from("email_log")
    .select("id, recipient, subject, step, provider, status, error, created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">
        Could not load the email log: {error.message}
      </div>
    );
  }

  const rows = (data ?? []) as EmailLogRow[];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Recipient</th>
              <th className="px-4 py-3 font-semibold">Subject</th>
              <th className="px-4 py-3 font-semibold">Step</th>
              <th className="px-4 py-3 font-semibold">Provider</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
              >
                <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                  {new Date(row.created_at).toLocaleString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
                <td className="px-4 py-3 text-slate-700">{row.recipient}</td>
                <td className="max-w-[300px] truncate px-4 py-3 font-medium text-brand-950">
                  {row.subject}
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {row.step ? `Email ${row.step}` : "—"}
                </td>
                <td className="px-4 py-3 text-slate-600">{row.provider ?? "—"}</td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-xs font-semibold",
                      row.status === "sent" && "bg-teal-50 text-teal-700",
                      row.status === "simulated" && "bg-amber-50 text-amber-700",
                      row.status === "failed" && "bg-red-50 text-red-700"
                    )}
                    title={row.error ?? undefined}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                  No emails sent yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AdminEmailsPage() {
  return (
    <div>
      <h1 className="text-2xl font-extrabold tracking-tight text-brand-950">
        Email Log
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        Every outbound email attempt. &quot;Simulated&quot; means no email
        provider is configured yet — the email content was recorded instead of
        delivered.
      </p>
      <p className="mt-3 flex items-start gap-2 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
        <Mail className="mt-0.5 size-4 shrink-0" aria-hidden />
        To send real emails, add a RESEND_API_KEY environment variable on
        Vercel and verify your sending domain in Resend. Until then, the
        six-email series runs in simulated mode so the whole flow can be
        verified.
      </p>
      <div className="mt-6">
        <Suspense fallback={<EmailsSkeleton />}>
          <EmailsData />
        </Suspense>
      </div>
    </div>
  );
}
