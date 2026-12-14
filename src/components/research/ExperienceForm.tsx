"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const COUNTRIES = [
  "Afghanistan", "Australia", "Austria", "Bangladesh", "Belgium", "Brazil",
  "Bulgaria", "Canada", "China", "Croatia", "Cyprus", "Czech Republic",
  "Denmark", "Egypt", "Estonia", "Finland", "France", "Germany", "Greece",
  "Hungary", "India", "Indonesia", "Ireland", "Italy", "Japan", "Kenya",
  "Latvia", "Lithuania", "Luxembourg", "Malaysia", "Malta", "Mexico",
  "Netherlands", "New Zealand", "Nigeria", "Norway", "Pakistan",
  "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Saudi Arabia",
  "Singapore", "Slovakia", "Slovenia", "South Africa", "South Korea",
  "Spain", "Sri Lanka", "Sweden", "Switzerland", "Thailand", "Turkey",
  "Ukraine", "United Arab Emirates", "United Kingdom", "United States",
  "Vietnam", "Other",
];

const PERIODS = [
  "Within the last 3 months",
  "3 to 12 months ago",
  "1 to 3 years ago",
  "More than 3 years ago",
  "Prefer not to say",
];

const SERVICE_TYPES = [
  "Forex / CFD broker",
  "Cryptocurrency exchange or wallet service",
  "Online investment platform",
  "Trading software or automated system",
  "Fund recovery service",
  "Payment or money transfer service",
  "Other financial service",
];

const DISCOVERY_SOURCES = [
  "Search engine",
  "Social media",
  "Online advertisement",
  "Telephone call",
  "Email or message",
  "Recommendation from a friend or family member",
  "Other",
  "Prefer not to say",
];

const ISSUES = [
  "Difficulty withdrawing funds",
  "Unexpected charges or fees",
  "Misleading investment information",
  "Account access restrictions",
  "Poor customer support",
  "Pressure to make further payments",
  "Suspected unauthorized transactions",
  "Suspicious recovery offers",
  "Other concerns",
];

const EDUCATIONAL_INTERESTS = [
  "Recognizing financial fraud",
  "Verifying financial companies",
  "Understanding withdrawal procedures",
  "Protecting personal information",
  "Avoiding recovery scams",
  "Understanding financial risks",
  "Finding official reporting resources",
];

const CONSENT_VERSION = "1.0";

type FormState = {
  country: string;
  period: string;
  serviceType: string;
  companyName: string;
  companyWebsite: string;
  discoverySource: string;
  issues: string[];
  risksExplained: string;
  recoveryCommunications: string;
  description: string;
  educationalInterests: string[];
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  privacyAck: boolean;
  contactPermission: boolean;
  newsletterConsent: boolean;
  // Honeypot — hidden from humans; bots fill it and are rejected silently.
  website_field: string;
};

const initialState: FormState = {
  country: "",
  period: "",
  serviceType: "",
  companyName: "",
  companyWebsite: "",
  discoverySource: "",
  issues: [],
  risksExplained: "",
  recoveryCommunications: "",
  description: "",
  educationalInterests: [],
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  privacyAck: false,
  contactPermission: false,
  newsletterConsent: false,
  website_field: "",
};

function toggleInArray(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter((v) => v !== value)
    : [...list, value];
}

export function ExperienceForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async () => {
    const validationErrors: string[] = [];
    if (!form.country) validationErrors.push("Please select your country of residence.");
    if (!form.serviceType) validationErrors.push("Please select the type of financial service involved.");
    if (!form.companyName.trim()) validationErrors.push("Please enter the company or platform name.");
    if (!form.privacyAck) validationErrors.push("Please confirm that you have read the Privacy Policy.");
    setErrors(validationErrors);
    if (validationErrors.length > 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch("/api/research-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, consentVersion: CONSENT_VERSION }),
      });
      if (!response.ok) {
        throw new Error(`Submission failed (${response.status})`);
      }
      router.push("/research/thank-you");
    } catch {
      setSubmitError(
        "We could not submit your experience right now. Please try again in a few minutes."
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {errors.length > 0 && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5" role="alert">
          <p className="flex items-center gap-2 font-semibold text-red-900">
            <AlertTriangle className="size-5" aria-hidden />
            Please complete the following:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-8 text-sm text-red-800">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {submitError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5" role="alert">
          <p className="text-sm font-medium text-red-900">{submitError}</p>
        </div>
      )}

      {/* Section 1 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-brand-950">
          <span className="mr-2 rounded-lg bg-brand-900 px-2.5 py-1 text-sm text-teal-300">1</span>
          General information
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="country" className="block text-sm font-semibold text-slate-700">
              Country of residence <span className="text-red-600">*</span>
            </label>
            <select
              id="country"
              value={form.country}
              onChange={(e) => set("country", e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
            >
              <option value="">Select your country</option>
              {COUNTRIES.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="period" className="block text-sm font-semibold text-slate-700">
              When did your experience occur?
            </label>
            <select
              id="period"
              value={form.period}
              onChange={(e) => set("period", e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
            >
              <option value="">Select approximate period</option>
              {PERIODS.map((period) => (
                <option key={period} value={period}>
                  {period}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-brand-950">
          <span className="mr-2 rounded-lg bg-brand-900 px-2.5 py-1 text-sm text-teal-300">2</span>
          Financial platform information
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="serviceType" className="block text-sm font-semibold text-slate-700">
              What type of financial service was involved? <span className="text-red-600">*</span>
            </label>
            <select
              id="serviceType"
              value={form.serviceType}
              onChange={(e) => set("serviceType", e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
            >
              <option value="">Select service type</option>
              {SERVICE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="companyName" className="block text-sm font-semibold text-slate-700">
              Company or platform name <span className="text-red-600">*</span>
            </label>
            <input
              id="companyName"
              type="text"
              value={form.companyName}
              onChange={(e) => set("companyName", e.target.value)}
              placeholder="e.g. Example Trading Ltd"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
            />
          </div>
          <div>
            <label htmlFor="companyWebsite" className="block text-sm font-semibold text-slate-700">
              Company website (if known)
            </label>
            <input
              id="companyWebsite"
              type="text"
              value={form.companyWebsite}
              onChange={(e) => set("companyWebsite", e.target.value)}
              placeholder="e.g. www.example.com"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
            />
          </div>
          <div>
            <label htmlFor="discoverySource" className="block text-sm font-semibold text-slate-700">
              How did you first discover the company?
            </label>
            <select
              id="discoverySource"
              value={form.discoverySource}
              onChange={(e) => set("discoverySource", e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
            >
              <option value="">Select source</option>
              {DISCOVERY_SOURCES.map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-brand-950">
          <span className="mr-2 rounded-lg bg-brand-900 px-2.5 py-1 text-sm text-teal-300">3</span>
          Your experience
        </h2>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-slate-700">
            Which issues did you experience?
          </legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {ISSUES.map((issue) => (
              <label
                key={issue}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors",
                  form.issues.includes(issue)
                    ? "border-teal-500 bg-teal-50 text-teal-900"
                    : "border-slate-200 text-slate-700 hover:border-brand-300 hover:bg-brand-50"
                )}
              >
                <input
                  type="checkbox"
                  checked={form.issues.includes(issue)}
                  onChange={() => set("issues", toggleInArray(form.issues, issue))}
                  className="size-4 accent-teal-600"
                />
                {issue}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <fieldset>
            <legend className="text-sm font-semibold text-slate-700">
              Were the risks and contractual terms clearly explained?
            </legend>
            <div className="mt-3 flex gap-2">
              {["Yes", "No", "Not sure"].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => set("risksExplained", option)}
                  aria-pressed={form.risksExplained === option}
                  className={cn(
                    "flex-1 rounded-lg border-2 px-3 py-2 text-sm font-medium transition-colors",
                    form.risksExplained === option
                      ? "border-teal-600 bg-teal-50 text-teal-900"
                      : "border-slate-200 text-slate-600 hover:border-brand-300"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold text-slate-700">
              Did you receive unexpected recovery-related communications afterward?
            </legend>
            <div className="mt-3 flex gap-2">
              {["Yes", "No", "Not sure"].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => set("recoveryCommunications", option)}
                  aria-pressed={form.recoveryCommunications === option}
                  className={cn(
                    "flex-1 rounded-lg border-2 px-3 py-2 text-sm font-medium transition-colors",
                    form.recoveryCommunications === option
                      ? "border-teal-600 bg-teal-50 text-teal-900"
                      : "border-slate-200 text-slate-600 hover:border-brand-300"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="mt-6">
          <label htmlFor="description" className="block text-sm font-semibold text-slate-700">
            Describe your experience in your own words
          </label>
          <textarea
            id="description"
            rows={5}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="Share what happened — the more relevant detail, the more useful for research."
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
          />
          <p className="mt-2 text-xs text-slate-500">
            Please do not include passwords, recovery phrases, identity
            documents, bank statements or other confidential material.
          </p>
        </div>
      </section>

      {/* Section 4 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-brand-950">
          <span className="mr-2 rounded-lg bg-brand-900 px-2.5 py-1 text-sm text-teal-300">4</span>
          Educational needs
        </h2>
        <p className="mt-3 text-sm text-slate-600">
          Which information would you find helpful?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {EDUCATIONAL_INTERESTS.map((interest) => (
            <label
              key={interest}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors",
                form.educationalInterests.includes(interest)
                  ? "border-teal-500 bg-teal-50 text-teal-900"
                  : "border-slate-200 text-slate-700 hover:border-brand-300 hover:bg-brand-50"
              )}
            >
              <input
                type="checkbox"
                checked={form.educationalInterests.includes(interest)}
                onChange={() =>
                  set("educationalInterests", toggleInArray(form.educationalInterests, interest))
                }
                className="size-4 accent-teal-600"
              />
              {interest}
            </label>
          ))}
        </div>
      </section>

      {/* Section 5 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-brand-950">
          <span className="mr-2 rounded-lg bg-brand-900 px-2.5 py-1 text-sm text-teal-300">5</span>
          Optional contact details
        </h2>
        <p className="mt-3 text-sm text-slate-600">
          You may submit your experience anonymously. Contact information is
          not required to access our educational resources.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <div>
            <label htmlFor="contactName" className="block text-sm font-semibold text-slate-700">
              Name (optional)
            </label>
            <input
              id="contactName"
              type="text"
              value={form.contactName}
              onChange={(e) => set("contactName", e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
            />
          </div>
          <div>
            <label htmlFor="contactEmail" className="block text-sm font-semibold text-slate-700">
              Email address (optional)
            </label>
            <input
              id="contactEmail"
              type="email"
              value={form.contactEmail}
              onChange={(e) => set("contactEmail", e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
            />
          </div>
          <div>
            <label htmlFor="contactPhone" className="block text-sm font-semibold text-slate-700">
              Telephone number (optional)
            </label>
            <input
              id="contactPhone"
              type="tel"
              value={form.contactPhone}
              onChange={(e) => set("contactPhone", e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-brand-400 focus:outline-2 focus:outline-brand-500"
            />
          </div>
        </div>
      </section>

      {/* Section 6 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-brand-950">
          <span className="mr-2 rounded-lg bg-brand-900 px-2.5 py-1 text-sm text-teal-300">6</span>
          Privacy and permissions
        </h2>
        <div className="mt-5 space-y-3">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.privacyAck}
              onChange={(e) => set("privacyAck", e.target.checked)}
              className="mt-0.5 size-4 accent-teal-600"
            />
            <span>
              I acknowledge that I have read the{" "}
              <Link href="/privacy-policy" className="font-semibold text-teal-700 underline underline-offset-2">
                Privacy Policy
              </Link>{" "}
              and understand the purpose of this research submission.{" "}
              <span className="text-red-600">*</span>
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.contactPermission}
              onChange={(e) => set("contactPermission", e.target.checked)}
              className="mt-0.5 size-4 accent-teal-600"
            />
            <span>
              I voluntarily agree to be contacted regarding my experience for
              research purposes.
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.newsletterConsent}
              onChange={(e) => set("newsletterConsent", e.target.checked)}
              className="mt-0.5 size-4 accent-teal-600"
            />
            <span>
              I would like to receive free RecoverIntel educational updates by
              email.
            </span>
          </label>
        </div>
        <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-500">
          Research contact permission is not permission for sales calls.
          Submissions are not transferred to sales teams.
        </p>
      </section>

      {/* Honeypot — hidden from real users */}
      <div className="hidden" aria-hidden>
        <label>
          Leave this field empty
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website_field}
            onChange={(e) => set("website_field", e.target.value)}
          />
        </label>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-teal-700 disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
        >
          <Send className="size-4" aria-hidden />
          {submitting ? "Submitting…" : "Submit My Experience"}
        </button>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          RecoverIntel does not assess recovery eligibility, manage financial
          claims or promise the return of funds.
        </p>
      </div>
    </div>
  );
}
