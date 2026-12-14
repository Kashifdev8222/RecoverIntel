import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft } from "lucide-react";
import { createServiceClient } from "@/lib/supabase/server";
import { FollowUpControls } from "@/components/admin/FollowUpControls";

export const metadata: Metadata = {
  title: "Submission Details",
  robots: { index: false, follow: false },
};


type SubmissionDetail = {
  id: string;
  created_at: string;
  country: string;
  period: string | null;
  service_type: string;
  company_name: string;
  company_website: string | null;
  discovery_source: string | null;
  issues: string[];
  risks_explained: string | null;
  recovery_communications: string | null;
  experience_description: string | null;
  educational_interests: string[];
  contact_name: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  privacy_ack: boolean;
  contact_permission: boolean;
  newsletter_consent: boolean;
  consent_version: string | null;
  followup_status: string;
  followup_notes: string | null;
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-slate-800">{children}</dd>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-hidden>
      <div className="h-6 w-40 rounded-lg bg-slate-200" />
      <div className="h-96 rounded-2xl bg-slate-100" />
    </div>
  );
}

async function SubmissionDetailData({ id }: { id: string }) {
  await connection();

  const client = createServiceClient();
  const { data, error } = await client
    .from("research_submissions")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    notFound();
  }

  const row = data as SubmissionDetail;

  return (
    <div>
      <Link
        href="/admin/submissions"
        className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to submissions
      </Link>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-brand-950">
              {row.company_name}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Received{" "}
              {new Date(row.created_at).toLocaleString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
          <div className="flex gap-2">
            {row.contact_permission && (
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                Contact permitted
              </span>
            )}
            {row.newsletter_consent && (
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                Newsletter opt-in
              </span>
            )}
          </div>
        </div>

        <dl className="mt-8 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
          <Field label="Country">{row.country}</Field>
          <Field label="Period">{row.period ?? "—"}</Field>
          <Field label="Service type">{row.service_type}</Field>
          <Field label="Website">
            {row.company_website ? (
              <a
                href={
                  row.company_website.startsWith("http")
                    ? row.company_website
                    : `https://${row.company_website}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 underline underline-offset-2"
              >
                {row.company_website}
              </a>
            ) : (
              "—"
            )}
          </Field>
          <Field label="Discovery source">{row.discovery_source ?? "—"}</Field>
          <Field label="Consent version">{row.consent_version ?? "—"}</Field>
        </dl>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand-950">
            Reported issues
          </h2>
          {row.issues.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {row.issues.map((issue) => (
                <span
                  key={issue}
                  className="rounded-full bg-amber-50 px-3 py-1 text-sm text-amber-800"
                >
                  {issue}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-slate-500">None reported.</p>
          )}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <Field label="Risks clearly explained?">
            {row.risks_explained ?? "—"}
          </Field>
          <Field label="Unexpected recovery communications?">
            {row.recovery_communications ?? "—"}
          </Field>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand-950">
            Experience description
          </h2>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
            {row.experience_description || "—"}
          </p>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand-950">
            Educational interests
          </h2>
          {row.educational_interests.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {row.educational_interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-800"
                >
                  {interest}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-slate-500">None selected.</p>
          )}
        </div>

        <div className="mt-8 rounded-xl bg-slate-50 p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand-950">
            Optional contact details
          </h2>
          <dl className="mt-3 grid gap-4 sm:grid-cols-3">
            <Field label="Name">{row.contact_name ?? "—"}</Field>
            <Field label="Email">{row.contact_email ?? "—"}</Field>
            <Field label="Phone">{row.contact_phone ?? "—"}</Field>
          </dl>
          <p className="mt-4 text-xs text-slate-500">
            Privacy policy acknowledged: {row.privacy_ack ? "Yes" : "No"}.
            Contact permission covers research follow-up only — never sales.
          </p>
        </div>

        <div className="mt-8 rounded-xl bg-slate-50 p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand-950">
            Research follow-up
          </h2>
          <p className="mt-2 text-xs text-slate-500">
            Track research-only follow-up. This workflow is separate from all
            marketing and sales activity.
          </p>
          <div className="mt-4">
            <FollowUpControls
              submissionId={row.id}
              contactPermission={row.contact_permission}
              initialStatus={row.followup_status}
              initialNotes={row.followup_notes}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function SubmissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <SubmissionDetailData id={id} />
    </Suspense>
  );
}
