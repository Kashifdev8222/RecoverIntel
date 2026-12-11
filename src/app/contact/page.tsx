import type { Metadata } from "next";
import Link from "next/link";
import {
  Landmark,
  Mail,
  MessageCircleQuestion,
  ShieldAlert,
  UserSearch,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Callout } from "@/components/ui/Callout";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "How to contact the RecoverIntel team with questions about the platform, its educational content or your data.",
};

const contactTopics = [
  {
    icon: MessageCircleQuestion,
    title: "General questions",
    text: "Questions about our educational resources, articles or tools.",
  },
  {
    icon: UserSearch,
    title: "Data rights",
    text: "Requests to access, correct or delete your personal information — see our Data Rights page.",
  },
  {
    icon: Landmark,
    title: "Corrections & resources",
    text: "Report an error in our content or suggest an official resource to add to our directory.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand-950">
        <Container className="py-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">
            Contact Us
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            How to reach the RecoverIntel team
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            We welcome questions about the platform, its educational content
            and how your information is handled.
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
              <Mail
                className="mx-auto size-10 text-teal-700"
                aria-hidden
              />
              <h2 className="mt-4 text-xl font-bold text-brand-950">
                Email us
              </h2>
              {/* TODO: verify contact email address before public launch */}
              <a
                href="mailto:contact@recoverintel.com"
                className="mt-2 inline-block text-lg font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-800"
              >
                contact@recoverintel.com
              </a>
              <p className="mt-3 text-sm text-slate-500">
                We aim to respond to educational questions within a few
                business days.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {contactTopics.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-brand-950">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 space-y-4">
              <Callout
                variant="warning"
                title="Please never send confidential material"
              >
                Do not include banking passwords, cryptocurrency recovery
                phrases, identity documents, bank statements or other
                confidential information in any message to us. We do not need
                it and cannot protect it.
              </Callout>
              <Callout variant="danger" title="We cannot assess individual cases">
                RecoverIntel does not investigate individual cases, assess
                recovery eligibility or intervene in financial disputes. If
                you suspect fraud, contact your bank or payment provider
                through official channels and see our Official Resources
                directory for recognized reporting organizations.
              </Callout>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm">
              <ShieldAlert className="size-4 text-slate-500" aria-hidden />
              <span className="text-slate-600">
                Quick answers are available in our{" "}
                <Link
                  href="/faq"
                  className="font-semibold text-teal-700 underline underline-offset-2"
                >
                  Frequently Asked Questions
                </Link>
                .
              </span>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
