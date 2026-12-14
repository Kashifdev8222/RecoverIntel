import type { Metadata } from "next";
import { ExternalLink, Landmark, Scale, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Callout } from "@/components/ui/Callout";

export const metadata: Metadata = {
  title: "Official Financial Regulators and Fraud Reporting Resources",
  description:
    "A directory of recognized financial regulators, consumer protection organizations and official fraud reporting channels around the world.",
};

type Resource = {
  region: string;
  organization: string;
  website: string;
  description: string;
};

const resources: Resource[] = [
  {
    region: "United Kingdom",
    organization: "Financial Conduct Authority (FCA)",
    website: "https://www.fca.org.uk",
    description: "Regulates financial services and publishes warnings about unauthorized firms.",
  },
  {
    region: "United Kingdom",
    organization: "Financial Ombudsman Service",
    website: "https://www.financial-ombudsman.org.uk",
    description: "Resolves complaints between consumers and financial businesses.",
  },
  {
    region: "United Kingdom",
    organization: "National Cyber Security Centre (NCSC)",
    website: "https://www.ncsc.gov.uk",
    description: "Guidance on protecting yourself and your devices online.",
  },
  {
    region: "United Kingdom",
    organization: "Information Commissioner's Office (ICO)",
    website: "https://ico.org.uk",
    description: "Data protection rights and reporting of data-related concerns.",
  },
  {
    region: "Australia",
    organization: "Scamwatch",
    website: "https://www.scamwatch.gov.au",
    description: "Reports on scams affecting Australians and how to recognize them.",
  },
  {
    region: "Australia",
    organization: "ASIC MoneySmart",
    website: "https://moneysmart.gov.au",
    description: "Financial guidance and warnings from Australia's financial regulator.",
  },
  {
    region: "Canada",
    organization: "Canadian Anti-Fraud Centre",
    website: "https://antifraudcentre-centreantifraude.ca",
    description: "National reporting and prevention resource for fraud in Canada.",
  },
  {
    region: "United States",
    organization: "Federal Trade Commission (FTC)",
    website: "https://reportfraud.ftc.gov",
    description: "Official channel to report fraud and scams in the United States.",
  },
  {
    region: "United States",
    organization: "Investor.gov",
    website: "https://www.investor.gov",
    description: "Investor education from the U.S. Securities and Exchange Commission.",
  },
  {
    region: "European Union",
    organization: "European Securities and Markets Authority (ESMA)",
    website: "https://www.esma.europa.eu",
    description: "EU securities regulator with warnings about unauthorized firms.",
  },
  {
    region: "Germany",
    organization: "BaFin",
    website: "https://www.bafin.de",
    description: "Germany's financial supervisory authority.",
  },
  {
    region: "France",
    organization: "AMF",
    website: "https://www.amf-france.org",
    description: "France's financial markets authority with warnings lists.",
  },
  {
    region: "Spain",
    organization: "CNMV",
    website: "https://www.cnmv.es",
    description: "Spain's securities market commission.",
  },
  {
    region: "Italy",
    organization: "CONSOB",
    website: "https://www.consob.it",
    description: "Italy's companies and exchange commission.",
  },
  {
    region: "Cyprus",
    organization: "CySEC",
    website: "https://www.cysec.gov.cy",
    description: "Cyprus Securities and Exchange Commission.",
  },
  {
    region: "International",
    organization: "IOSCO",
    website: "https://www.iosco.org",
    description: "International body of securities regulators, with member lists worldwide.",
  },
];

export default function OfficialResourcesPage() {
  return (
    <>
      <section className="bg-brand-950">
        <Container className="py-20 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-1.5 text-sm font-medium text-teal-300">
            <Landmark className="size-4" aria-hidden />
            Verified official channels
          </p>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Official Consumer Protection Resources
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Recognized financial regulators, consumer protection organizations
            and official fraud reporting channels around the world. Use these
            to verify companies, check warnings and report suspected fraud.
          </p>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="mx-auto max-w-5xl">
            <Callout variant="info" title="Please note">
              RecoverIntel is not affiliated with, endorsed by or acting on
              behalf of any of these organizations. Links are provided for
              your convenience — always verify you are on the official website
              before sharing any information.
            </Callout>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {resources.map((resource) => (
                <div
                  key={`${resource.region}-${resource.organization}`}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
                    {resource.region}
                  </p>
                  <h2 className="mt-2 text-lg font-bold text-brand-950">
                    {resource.organization}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {resource.description}
                  </p>
                  <a
                    href={resource.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 underline underline-offset-2 transition-colors hover:text-teal-800"
                  >
                    Visit official website
                    <ExternalLink className="size-3.5" aria-hidden />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="flex items-center gap-2 text-lg font-bold text-brand-950">
                  <Scale className="size-5 text-brand-700" aria-hidden />
                  Not sure where to report?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Start with your country&apos;s national fraud reporting
                  center or financial regulator. Your bank or payment provider
                  can also advise on dispute and reporting procedures for
                  payments you have made.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="flex items-center gap-2 text-lg font-bold text-brand-950">
                  <ShieldCheck className="size-5 text-brand-700" aria-hidden />
                  Verification before engagement
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Before engaging with any financial company, use these
                  regulators&apos; registers and warning lists to verify its
                  authorization status — see our Company Verification Checklist.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
