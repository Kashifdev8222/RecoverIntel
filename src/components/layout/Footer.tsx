import Link from "next/link";
import { Suspense } from "react";
import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CopyrightYear } from "@/components/ui/CopyrightYear";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { legalNav, site } from "@/lib/site";

const learnLinks = [
  { label: "Knowledge Center", href: "/knowledge-center" },
  { label: "Financial Safety Center", href: "/safety-center" },
  { label: "Financial Safety Assessment", href: "/safety-center/assessment" },
  { label: "Official Resources", href: "/official-resources" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Corporate Transparency", href: "/about/transparency" },
  { label: "Consumer Research", href: "/research" },
  { label: "Frequently Asked Questions", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-brand-950 text-slate-300">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-teal-300">
                <ShieldCheck className="size-5" aria-hidden />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                RecoverIntel
              </span>
            </Link>
            <p className="mt-4 text-sm font-semibold tracking-wide text-teal-300">
              {site.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Free educational resources, consumer awareness information and
              financial market research.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white">
              Learn
            </h2>
            <ul className="mt-4 space-y-2.5">
              {learnLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white">
              Research & Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white">
              Your security
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              We will never request access to your bank account, trading
              account, cryptocurrency wallet or personal financial
              credentials.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Never share passwords, verification codes or recovery phrases
              with anyone.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white">
            Free educational updates
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Receive our six-part financial awareness series and occasional
            educational updates. Free forever, unsubscribe any time.
          </p>
          <div className="mt-4">
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-sm leading-relaxed text-slate-400">
            RecoverIntel is a free informational and consumer research platform
            operated by {site.operator}. We do not recover funds, manage claims,
            promise financial recovery or provide financial, investment or
            legal advice. RecoverIntel is not a fund recovery service and is
            not affiliated with any financial regulator or government
            organization.
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <nav
              className="flex flex-wrap gap-x-5 gap-y-2"
              aria-label="Legal"
            >
              {legalNav.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="text-sm text-slate-500">
              ©{" "}
              <Suspense fallback={2026}>
                <CopyrightYear />
              </Suspense>{" "}
              {site.name}. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
