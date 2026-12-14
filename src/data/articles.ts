import type { MDXContent } from "mdx/types";
import type { CategorySlug } from "@/lib/knowledge";

import RecognizeInvestmentScam from "@/content/articles/how-to-recognize-an-online-investment-scam.mdx";
import AvoidBeingScammedAgain from "@/content/articles/how-to-avoid-becoming-a-victim-of-financial-fraud-again.mdx";
import RecoveryScams from "@/content/articles/recovery-scams-what-you-need-to-know.mdx";
import WithdrawalProblems from "@/content/articles/understanding-withdrawal-problems-with-online-trading-platforms.mdx";
import VerifyBroker from "@/content/articles/how-to-verify-an-online-broker-or-financial-service-provider.mdx";
import CryptocurrencyFraud from "@/content/articles/cryptocurrency-fraud-and-digital-wallet-protection.mdx";
import RemoteAccessFraud from "@/content/articles/remote-access-fraud-protect-your-computer-and-mobile-device.mdx";
import AfterSuspectedFraud from "@/content/articles/what-to-do-after-experiencing-suspected-financial-fraud.mdx";
import AITradingRisks from "@/content/articles/artificial-intelligence-and-automated-trading-understanding-the-risks.mdx";
import FinancialRegulators from "@/content/articles/understanding-financial-regulators-and-consumer-protection.mdx";

export type ArticleSource = {
  label: string;
  url: string;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: CategorySlug;
  author: string;
  published: string;
  lastReviewed: string;
  readingMinutes: number;
  sources: ArticleSource[];
  Content: MDXContent;
};

export const articles: Article[] = [
  {
    slug: "how-to-recognize-an-online-investment-scam",
    title: "How to Recognize an Online Investment Scam",
    description:
      "Learn the seven warning signs of online investment scams, including guaranteed returns, pressure tactics and withdrawal problems.",
    category: "fraud-awareness",
    author: "RecoverIntel Editorial Team",
    published: "2026-12-14",
    lastReviewed: "2026-12-14",
    readingMinutes: 7,
    sources: [
      {
        label: "U.S. Federal Trade Commission — Report Fraud",
        url: "https://reportfraud.ftc.gov",
      },
      {
        label: "U.K. Financial Conduct Authority",
        url: "https://www.fca.org.uk",
      },
      {
        label: "U.S. SEC — Investor.gov",
        url: "https://www.investor.gov",
      },
      {
        label: "ASIC MoneySmart (Australia)",
        url: "https://moneysmart.gov.au",
      },
      {
        label: "Scamwatch (Australia)",
        url: "https://www.scamwatch.gov.au",
      },
    ],
    Content: RecognizeInvestmentScam,
  },
  {
    slug: "how-to-avoid-becoming-a-victim-of-financial-fraud-again",
    title: "How to Avoid Becoming a Victim of Financial Fraud Again",
    description:
      "How to protect yourself from repeat financial fraud, including recovery scams that target people who have already lost money.",
    category: "recovery-scam-prevention",
    author: "RecoverIntel Editorial Team",
    published: "2026-12-14",
    lastReviewed: "2026-12-14",
    readingMinutes: 7,
    sources: [
      {
        label: "Canadian Anti-Fraud Centre",
        url: "https://antifraudcentre-centreantifraude.ca",
      },
      {
        label: "Scamwatch (Australia)",
        url: "https://www.scamwatch.gov.au",
      },
      {
        label: "U.S. Federal Trade Commission — Report Fraud",
        url: "https://reportfraud.ftc.gov",
      },
      {
        label: "U.K. National Cyber Security Centre",
        url: "https://www.ncsc.gov.uk",
      },
    ],
    Content: AvoidBeingScammedAgain,
  },
  {
    slug: "recovery-scams-what-you-need-to-know",
    title: "Recovery Scams: What You Need to Know",
    description:
      "What recovery scams are, how they work and how to recognize the warning signs before making another payment.",
    category: "recovery-scam-prevention",
    author: "RecoverIntel Editorial Team",
    published: "2026-12-14",
    lastReviewed: "2026-12-14",
    readingMinutes: 6,
    sources: [
      {
        label: "U.S. Federal Trade Commission — Report Fraud",
        url: "https://reportfraud.ftc.gov",
      },
      {
        label: "U.K. Financial Conduct Authority",
        url: "https://www.fca.org.uk",
      },
      {
        label: "Scamwatch (Australia)",
        url: "https://www.scamwatch.gov.au",
      },
      {
        label: "U.S. SEC — Investor.gov",
        url: "https://www.investor.gov",
      },
    ],
    Content: RecoveryScams,
  },
  {
    slug: "understanding-withdrawal-problems-with-online-trading-platforms",
    title: "Why Trading Platforms May Delay Withdrawals",
    description:
      "Why trading platforms delay withdrawals, which reasons may be legitimate and which warning signs require caution.",
    category: "withdrawal-issues",
    author: "RecoverIntel Editorial Team",
    published: "2026-12-14",
    lastReviewed: "2026-12-14",
    readingMinutes: 5,
    sources: [
      {
        label: "U.K. Financial Conduct Authority",
        url: "https://www.fca.org.uk",
      },
      {
        label: "U.K. Financial Ombudsman Service",
        url: "https://www.financial-ombudsman.org.uk",
      },
      {
        label: "ASIC MoneySmart (Australia)",
        url: "https://moneysmart.gov.au",
      },
      {
        label: "Cyprus Securities and Exchange Commission (CySEC)",
        url: "https://www.cysec.gov.cy",
      },
    ],
    Content: WithdrawalProblems,
  },
  {
    slug: "how-to-verify-an-online-broker-or-financial-service-provider",
    title: "How to Verify an Online Broker or Financial Service Provider",
    description:
      "A seven-step guide to independently verifying an online broker or financial service provider before you commit money.",
    category: "broker-verification",
    author: "RecoverIntel Editorial Team",
    published: "2026-12-14",
    lastReviewed: "2026-12-14",
    readingMinutes: 8,
    sources: [
      {
        label: "U.K. Financial Conduct Authority",
        url: "https://www.fca.org.uk",
      },
      {
        label: "European Securities and Markets Authority (ESMA)",
        url: "https://www.esma.europa.eu",
      },
      {
        label: "IOSCO (International Organization of Securities Commissions)",
        url: "https://www.iosco.org",
      },
      {
        label: "U.S. SEC — Investor.gov",
        url: "https://www.investor.gov",
      },
      {
        label: "ASIC MoneySmart (Australia)",
        url: "https://moneysmart.gov.au",
      },
    ],
    Content: VerifyBroker,
  },
  {
    slug: "cryptocurrency-fraud-and-digital-wallet-protection",
    title: "Cryptocurrency Fraud and Digital Wallet Protection",
    description:
      "How cryptocurrency fraud works and how to protect your digital wallet, recovery phrase and private keys.",
    category: "digital-security",
    author: "RecoverIntel Editorial Team",
    published: "2026-12-14",
    lastReviewed: "2026-12-14",
    readingMinutes: 6,
    sources: [
      {
        label: "U.K. National Cyber Security Centre",
        url: "https://www.ncsc.gov.uk",
      },
      {
        label: "U.S. Federal Trade Commission — Report Fraud",
        url: "https://reportfraud.ftc.gov",
      },
      {
        label: "U.K. Financial Conduct Authority",
        url: "https://www.fca.org.uk",
      },
      {
        label: "U.S. SEC — Investor.gov",
        url: "https://www.investor.gov",
      },
    ],
    Content: CryptocurrencyFraud,
  },
  {
    slug: "remote-access-fraud-protect-your-computer-and-mobile-device",
    title: "Remote-Access Fraud: Protect Your Computer and Mobile Device",
    description:
      "How remote-access fraud works and how to protect your computer, mobile device and financial accounts.",
    category: "digital-security",
    author: "RecoverIntel Editorial Team",
    published: "2026-12-14",
    lastReviewed: "2026-12-14",
    readingMinutes: 5,
    sources: [
      {
        label: "U.K. National Cyber Security Centre",
        url: "https://www.ncsc.gov.uk",
      },
      {
        label: "U.S. Federal Trade Commission — Report Fraud",
        url: "https://reportfraud.ftc.gov",
      },
      {
        label: "Scamwatch (Australia)",
        url: "https://www.scamwatch.gov.au",
      },
      {
        label: "Canadian Anti-Fraud Centre",
        url: "https://antifraudcentre-centreantifraude.ca",
      },
    ],
    Content: RemoteAccessFraud,
  },
  {
    slug: "what-to-do-after-experiencing-suspected-financial-fraud",
    title: "What to Do After Experiencing Suspected Financial Fraud",
    description:
      "Practical steps to take after suspected financial fraud: payments, banks, accounts, records and reporting.",
    category: "fraud-awareness",
    author: "RecoverIntel Editorial Team",
    published: "2026-12-14",
    lastReviewed: "2026-12-14",
    readingMinutes: 6,
    sources: [
      {
        label: "U.S. Federal Trade Commission — Report Fraud",
        url: "https://reportfraud.ftc.gov",
      },
      {
        label: "Scamwatch (Australia)",
        url: "https://www.scamwatch.gov.au",
      },
      {
        label: "Canadian Anti-Fraud Centre",
        url: "https://antifraudcentre-centreantifraude.ca",
      },
      {
        label: "U.K. Financial Ombudsman Service",
        url: "https://www.financial-ombudsman.org.uk",
      },
    ],
    Content: AfterSuspectedFraud,
  },
  {
    slug: "artificial-intelligence-and-automated-trading-understanding-the-risks",
    title: "Artificial Intelligence and Automated Trading: Understanding the Risks",
    description:
      "The realistic limitations of AI and automated trading software — and what no software can guarantee.",
    category: "financial-education",
    author: "RecoverIntel Editorial Team",
    published: "2026-12-14",
    lastReviewed: "2026-12-14",
    readingMinutes: 6,
    sources: [
      {
        label: "European Securities and Markets Authority (ESMA)",
        url: "https://www.esma.europa.eu",
      },
      {
        label: "U.K. Financial Conduct Authority",
        url: "https://www.fca.org.uk",
      },
      {
        label: "IOSCO (International Organization of Securities Commissions)",
        url: "https://www.iosco.org",
      },
      {
        label: "U.S. SEC — Investor.gov",
        url: "https://www.investor.gov",
      },
    ],
    Content: AITradingRisks,
  },
  {
    slug: "understanding-financial-regulators-and-consumer-protection",
    title: "Understanding Financial Regulators and Consumer Protection",
    description:
      "What financial regulators can and cannot do, and how to verify organizations that claim regulatory authority.",
    category: "broker-verification",
    author: "RecoverIntel Editorial Team",
    published: "2026-12-14",
    lastReviewed: "2026-12-14",
    readingMinutes: 5,
    sources: [
      {
        label: "IOSCO (International Organization of Securities Commissions)",
        url: "https://www.iosco.org",
      },
      {
        label: "European Securities and Markets Authority (ESMA)",
        url: "https://www.esma.europa.eu",
      },
      {
        label: "U.K. Financial Conduct Authority",
        url: "https://www.fca.org.uk",
      },
      {
        label: "U.S. SEC — Investor.gov",
        url: "https://www.investor.gov",
      },
      {
        label: "U.S. Federal Trade Commission — Report Fraud",
        url: "https://reportfraud.ftc.gov",
      },
    ],
    Content: FinancialRegulators,
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  return articles.filter((a) => a.category === category);
}

export function getRelatedArticles(article: Article, count = 3): Article[] {
  const sameCategory = articles.filter(
    (a) => a.category === article.category && a.slug !== article.slug
  );
  const others = articles.filter(
    (a) => a.category !== article.category && a.slug !== article.slug
  );
  return [...sameCategory, ...others].slice(0, count);
}
