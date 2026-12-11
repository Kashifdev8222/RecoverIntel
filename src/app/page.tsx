import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  HandCoins,
  Landmark,
  LockKeyhole,
  MessageSquareWarning,
  PhoneOff,
  SearchCheck,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

const heroSigns = [
  {
    icon: HandCoins,
    text: "Promises of guaranteed or risk-free returns",
  },
  {
    icon: PhoneOff,
    text: "Unexpected calls about recovering your lost funds",
  },
  {
    icon: Wallet,
    text: "Withdrawal delays and demands for extra payments",
  },
  {
    icon: LockKeyhole,
    text: "Requests for remote access or wallet credentials",
  },
  {
    icon: BarChart3,
    text: "Dashboards showing profits you cannot withdraw",
  },
];

const infoCards = [
  {
    icon: AlertTriangle,
    title: "Investment Fraud Awareness",
    text: "Learn how misleading investment schemes operate and how to recognize common warning signs.",
    href: "/knowledge-center/fraud-awareness",
  },
  {
    icon: BarChart3,
    title: "Trading Platform Problems",
    text: "Understand account restrictions, withdrawal difficulties, unexpected fees and other common issues.",
    href: "/knowledge-center/withdrawal-issues",
  },
  {
    icon: MessageSquareWarning,
    title: "Recovery Scam Prevention",
    text: "Learn how to identify individuals and companies that target consumers who have previously experienced financial losses.",
    href: "/knowledge-center/recovery-scam-prevention",
  },
  {
    icon: SearchCheck,
    title: "Broker Verification",
    text: "Discover how to check publicly available corporate and regulatory information before engaging with financial service providers.",
    href: "/knowledge-center/broker-verification",
  },
  {
    icon: LockKeyhole,
    title: "Digital Financial Security",
    text: "Learn how to protect your personal information, financial accounts and digital devices.",
    href: "/knowledge-center/digital-security",
  },
  {
    icon: Landmark,
    title: "Official Reporting Resources",
    text: "Find links to recognized financial regulators, consumer protection organizations and official reporting channels.",
    href: "/official-resources",
  },
];

const commitments = [
  {
    icon: LockKeyhole,
    title: "We will never request access",
    text: "RecoverIntel will never request access to your bank account, trading account, cryptocurrency wallet or personal financial credentials.",
  },
  {
    icon: HandCoins,
    title: "No charges. No promises.",
    text: "We do not charge for submitting consumer experiences, promise financial recovery or request payments to release funds.",
  },
  {
    icon: ShieldCheck,
    title: "Information, not a recovery service",
    text: "RecoverIntel is an informational and consumer research platform, not a fund recovery service.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-950">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(13,148,136,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(74,136,176,0.18),transparent_55%)]"
          aria-hidden
        />
        <Container className="relative grid items-center gap-12 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-1.5 text-sm font-medium text-teal-300">
              <ShieldCheck className="size-4" aria-hidden />
              Free consumer education — no registration required
            </p>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Understand What Happened. Protect Your Financial Future.
            </h1>
            <p className="mt-6 text-lg font-semibold text-teal-200">
              Have You Experienced Problems With an Online Trading or
              Investment Platform?
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-300">
              Financial fraud, misleading investment promotions, withdrawal
              restrictions and unauthorized financial platforms affect
              consumers around the world.
            </p>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
              Understanding the warning signs and knowing where to find
              reliable information can help you make safer and more informed
              decisions.
            </p>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
              RecoverIntel provides free educational resources, consumer
              awareness information and financial market research to help
              individuals better understand these challenges.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/knowledge-center" variant="primary" size="lg">
                Explore Free Resources
                <ArrowRight className="size-4" aria-hidden />
              </LinkButton>
              <LinkButton
                href="/research/share-your-experience"
                variant="outline"
                size="lg"
              >
                Share Your Experience
              </LinkButton>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-teal-300">
                Do any of these sound familiar?
              </h2>
              <ul className="mt-5 space-y-4">
                {heroSigns.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-3 text-slate-200">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="text-sm leading-relaxed">{text}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-4 text-sm text-slate-300">
                Learn the warning signs — free guides in our{" "}
                <Link
                  href="/knowledge-center"
                  className="font-semibold text-teal-300 underline underline-offset-2"
                >
                  Knowledge Center
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Information Center */}
      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Our Information Center"
            title="Recognize the Risks. Protect Yourself."
            description="Whether you have experienced difficulties withdrawing funds, encountered misleading investment opportunities or received suspicious communications from someone claiming to recover your money, our educational resources are designed to help you understand the risks."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {infoCards.map(({ icon: Icon, title, text, href }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-teal-50 group-hover:text-teal-700">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-bold text-brand-950">
                  {title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {text}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                  Learn more
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Share your experience */}
      <section className="bg-brand-50">
        <Container className="grid gap-8 py-16 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl">
              Your Experience Can Make a Difference
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
              By voluntarily sharing your experience, you can contribute to
              research that helps identify recurring consumer concerns and
              improve public awareness.
            </p>
            <p className="mt-3 text-sm font-medium text-slate-600">
              Participation is free, and anonymous submissions are welcome.
            </p>
          </div>
          <LinkButton
            href="/research/share-your-experience"
            variant="secondary"
            size="lg"
          >
            Share Your Experience
          </LinkButton>
        </Container>
      </section>

      {/* Transparency commitment */}
      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Our Commitment to Transparency"
            title="What RecoverIntel Will Never Do"
            description="Our platform exists to inform and protect consumers. These commitments are part of how we operate."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {commitments.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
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
          <p className="mt-8 text-center text-sm text-slate-600">
            Learn more about who operates RecoverIntel on our{" "}
            <Link
              href="/about/transparency"
              className="font-semibold text-teal-700 underline underline-offset-2"
            >
              Corporate Transparency
            </Link>{" "}
            page.
          </p>
        </Container>
      </section>

      {/* Closing band */}
      <section className="bg-brand-900">
        <Container className="flex flex-col items-center gap-6 py-16 text-center">
          <ShieldCheck className="size-12 text-teal-300" aria-hidden />
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Information. Awareness. Protection.
          </h2>
          <p className="max-w-2xl leading-relaxed text-slate-300">
            Free educational resources to help you recognize financial risks,
            protect yourself and make safer, more informed decisions.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <LinkButton href="/knowledge-center" variant="primary" size="lg">
              Explore Free Resources
            </LinkButton>
            <LinkButton href="/official-resources" variant="outline" size="lg">
              Official Resources
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
