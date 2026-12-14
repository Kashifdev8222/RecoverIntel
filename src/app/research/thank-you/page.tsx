import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { Callout } from "@/components/ui/Callout";

export const metadata: Metadata = {
  title: "Thank You for Sharing Your Experience",
  description:
    "Your consumer research submission has been received. Continue protecting yourself with free educational resources.",
};

const nextReads = [
  {
    title: "How to Avoid Becoming a Victim of Financial Fraud Again",
    href: "/knowledge-center/recovery-scam-prevention/how-to-avoid-becoming-a-victim-of-financial-fraud-again",
  },
  {
    title: "Recovery Scams: What You Need to Know",
    href: "/knowledge-center/recovery-scam-prevention/recovery-scams-what-you-need-to-know",
  },
  {
    title: "How to Verify a Financial Company",
    href: "/knowledge-center/broker-verification/how-to-verify-an-online-broker-or-financial-service-provider",
  },
  {
    title: "Remote-Access Fraud: Protect Your Computer and Mobile Device",
    href: "/knowledge-center/digital-security/remote-access-fraud-protect-your-computer-and-mobile-device",
  },
];

export default function ThankYouPage() {
  return (
    <Container className="py-20">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
          <CheckCircle2 className="size-8" aria-hidden />
        </span>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
          Thank You for Sharing Your Experience
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Your submission has been received.
        </p>
        <p className="mt-3 leading-relaxed text-slate-600">
          By voluntarily sharing your experience, you are contributing to a
          better understanding of the challenges consumers may encounter when
          using online financial platforms.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-2xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-8">
          <h2 className="text-xl font-bold text-brand-950">
            What Happens Next?
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
            <li className="flex items-start gap-3">
              <ArrowRight className="mt-0.5 size-4 shrink-0 text-teal-600" aria-hidden />
              Your submission may be reviewed and categorized as part of our
              consumer research.
            </li>
            <li className="flex items-start gap-3">
              <ArrowRight className="mt-0.5 size-4 shrink-0 text-teal-600" aria-hidden />
              If you have provided contact details and the relevant
              permission, our research team may contact you to clarify
              information about your experience.
            </li>
            <li className="flex items-start gap-3">
              <ArrowRight className="mt-0.5 size-4 shrink-0 text-teal-600" aria-hidden />
              Research contact permission is never treated as permission for
              sales calls.
            </li>
          </ul>
          <p className="mt-5 text-sm text-slate-600">
            RecoverIntel does not assess claims, investigate individual
            recovery opportunities or arrange financial compensation.
          </p>
        </div>

        <div className="mt-10">
          <h2 className="text-center text-xl font-bold text-brand-950">
            Continue Protecting Yourself
          </h2>
          <p className="mt-2 text-center text-sm text-slate-600">
            We recommend exploring the following free educational resources:
          </p>
          <ul className="mt-6 space-y-3">
            {nextReads.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 transition-all hover:border-brand-200 hover:shadow-md"
                >
                  <span className="font-medium text-brand-950 group-hover:text-brand-800">
                    {item.title}
                  </span>
                  <ArrowRight
                    className="size-4 shrink-0 text-teal-600 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Callout variant="danger" title="Important Security Reminder" className="mt-10">
          Never provide banking passwords, cryptocurrency recovery phrases or
          remote access to someone who unexpectedly contacts you about
          financial recovery.
        </Callout>

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="text-slate-600">
            Thank you for contributing to greater financial awareness.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <LinkButton href="/knowledge-center" variant="primary">
              Explore the Knowledge Center
            </LinkButton>
            <LinkButton href="/official-resources" variant="outlineDark">
              Official Resources
            </LinkButton>
          </div>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-900">
            <ShieldCheck className="size-4 text-teal-600" aria-hidden />
            RecoverIntel — Information, Not a Recovery Service.
          </p>
        </div>
      </div>
    </Container>
  );
}
