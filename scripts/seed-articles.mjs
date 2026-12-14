// Seeds the articles table with the 10 launch articles.
// Content is read from src/content/articles/*.mdx (run BEFORE deleting those files).
// Idempotent: articles that already exist by slug are skipped.
// Usage: SUPABASE_DB_URL=... node scripts/seed-articles.mjs
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const seed = [
  {
    slug: "how-to-recognize-an-online-investment-scam",
    title: "How to Recognize an Online Investment Scam",
    description:
      "Learn the seven warning signs of online investment scams, including guaranteed returns, pressure tactics and withdrawal problems.",
    category: "fraud-awareness",
    author: "RecoverIntel Editorial Team",
    sources: [
      { label: "U.S. Federal Trade Commission — Report Fraud", url: "https://reportfraud.ftc.gov" },
      { label: "U.K. Financial Conduct Authority", url: "https://www.fca.org.uk" },
      { label: "U.S. SEC — Investor.gov", url: "https://www.investor.gov" },
      { label: "ASIC MoneySmart (Australia)", url: "https://moneysmart.gov.au" },
      { label: "Scamwatch (Australia)", url: "https://www.scamwatch.gov.au" },
    ],
  },
  {
    slug: "how-to-avoid-becoming-a-victim-of-financial-fraud-again",
    title: "How to Avoid Becoming a Victim of Financial Fraud Again",
    description:
      "How to protect yourself from repeat financial fraud, including recovery scams that target people who have already lost money.",
    category: "recovery-scam-prevention",
    author: "RecoverIntel Editorial Team",
    sources: [
      { label: "Canadian Anti-Fraud Centre", url: "https://antifraudcentre-centreantifraude.ca" },
      { label: "Scamwatch (Australia)", url: "https://www.scamwatch.gov.au" },
      { label: "U.S. Federal Trade Commission — Report Fraud", url: "https://reportfraud.ftc.gov" },
      { label: "U.K. National Cyber Security Centre", url: "https://www.ncsc.gov.uk" },
    ],
  },
  {
    slug: "recovery-scams-what-you-need-to-know",
    title: "Recovery Scams: What You Need to Know",
    description:
      "What recovery scams are, how they work and how to recognize the warning signs before making another payment.",
    category: "recovery-scam-prevention",
    author: "RecoverIntel Editorial Team",
    sources: [
      { label: "U.S. Federal Trade Commission — Report Fraud", url: "https://reportfraud.ftc.gov" },
      { label: "U.K. Financial Conduct Authority", url: "https://www.fca.org.uk" },
      { label: "Scamwatch (Australia)", url: "https://www.scamwatch.gov.au" },
      { label: "U.S. SEC — Investor.gov", url: "https://www.investor.gov" },
    ],
  },
  {
    slug: "understanding-withdrawal-problems-with-online-trading-platforms",
    title: "Why Trading Platforms May Delay Withdrawals",
    description:
      "Why trading platforms delay withdrawals, which reasons may be legitimate and which warning signs require caution.",
    category: "withdrawal-issues",
    author: "RecoverIntel Editorial Team",
    sources: [
      { label: "U.K. Financial Conduct Authority", url: "https://www.fca.org.uk" },
      { label: "U.K. Financial Ombudsman Service", url: "https://www.financial-ombudsman.org.uk" },
      { label: "ASIC MoneySmart (Australia)", url: "https://moneysmart.gov.au" },
      { label: "Cyprus Securities and Exchange Commission (CySEC)", url: "https://www.cysec.gov.cy" },
    ],
  },
  {
    slug: "how-to-verify-an-online-broker-or-financial-service-provider",
    title: "How to Verify an Online Broker or Financial Service Provider",
    description:
      "A seven-step guide to independently verifying an online broker or financial service provider before you commit money.",
    category: "broker-verification",
    author: "RecoverIntel Editorial Team",
    sources: [
      { label: "U.K. Financial Conduct Authority", url: "https://www.fca.org.uk" },
      { label: "European Securities and Markets Authority (ESMA)", url: "https://www.esma.europa.eu" },
      { label: "IOSCO (International Organization of Securities Commissions)", url: "https://www.iosco.org" },
      { label: "U.S. SEC — Investor.gov", url: "https://www.investor.gov" },
      { label: "ASIC MoneySmart (Australia)", url: "https://moneysmart.gov.au" },
    ],
  },
  {
    slug: "cryptocurrency-fraud-and-digital-wallet-protection",
    title: "Cryptocurrency Fraud and Digital Wallet Protection",
    description:
      "How cryptocurrency fraud works and how to protect your digital wallet, recovery phrase and private keys.",
    category: "digital-security",
    author: "RecoverIntel Editorial Team",
    sources: [
      { label: "U.K. National Cyber Security Centre", url: "https://www.ncsc.gov.uk" },
      { label: "U.S. Federal Trade Commission — Report Fraud", url: "https://reportfraud.ftc.gov" },
      { label: "U.K. Financial Conduct Authority", url: "https://www.fca.org.uk" },
      { label: "U.S. SEC — Investor.gov", url: "https://www.investor.gov" },
    ],
  },
  {
    slug: "remote-access-fraud-protect-your-computer-and-mobile-device",
    title: "Remote-Access Fraud: Protect Your Computer and Mobile Device",
    description:
      "How remote-access fraud works and how to protect your computer, mobile device and financial accounts.",
    category: "digital-security",
    author: "RecoverIntel Editorial Team",
    sources: [
      { label: "U.K. National Cyber Security Centre", url: "https://www.ncsc.gov.uk" },
      { label: "U.S. Federal Trade Commission — Report Fraud", url: "https://reportfraud.ftc.gov" },
      { label: "Scamwatch (Australia)", url: "https://www.scamwatch.gov.au" },
      { label: "Canadian Anti-Fraud Centre", url: "https://antifraudcentre-centreantifraude.ca" },
    ],
  },
  {
    slug: "what-to-do-after-experiencing-suspected-financial-fraud",
    title: "What to Do After Experiencing Suspected Financial Fraud",
    description:
      "Practical steps to take after suspected financial fraud: payments, banks, accounts, records and reporting.",
    category: "fraud-awareness",
    author: "RecoverIntel Editorial Team",
    sources: [
      { label: "U.S. Federal Trade Commission — Report Fraud", url: "https://reportfraud.ftc.gov" },
      { label: "Scamwatch (Australia)", url: "https://www.scamwatch.gov.au" },
      { label: "Canadian Anti-Fraud Centre", url: "https://antifraudcentre-centreantifraude.ca" },
      { label: "U.K. Financial Ombudsman Service", url: "https://www.financial-ombudsman.org.uk" },
    ],
  },
  {
    slug: "artificial-intelligence-and-automated-trading-understanding-the-risks",
    title: "Artificial Intelligence and Automated Trading: Understanding the Risks",
    description:
      "The realistic limitations of AI and automated trading software — and what no software can guarantee.",
    category: "financial-education",
    author: "RecoverIntel Editorial Team",
    sources: [
      { label: "European Securities and Markets Authority (ESMA)", url: "https://www.esma.europa.eu" },
      { label: "U.K. Financial Conduct Authority", url: "https://www.fca.org.uk" },
      { label: "IOSCO (International Organization of Securities Commissions)", url: "https://www.iosco.org" },
      { label: "U.S. SEC — Investor.gov", url: "https://www.investor.gov" },
    ],
  },
  {
    slug: "understanding-financial-regulators-and-consumer-protection",
    title: "Understanding Financial Regulators and Consumer Protection",
    description:
      "What financial regulators can and cannot do, and how to verify organizations that claim regulatory authority.",
    category: "broker-verification",
    author: "RecoverIntel Editorial Team",
    sources: [
      { label: "IOSCO (International Organization of Securities Commissions)", url: "https://www.iosco.org" },
      { label: "European Securities and Markets Authority (ESMA)", url: "https://www.esma.europa.eu" },
      { label: "U.K. Financial Conduct Authority", url: "https://www.fca.org.uk" },
      { label: "U.S. SEC — Investor.gov", url: "https://www.investor.gov" },
      { label: "U.S. Federal Trade Commission — Report Fraud", url: "https://reportfraud.ftc.gov" },
    ],
  },
];

const dbUrl = process.env.SUPABASE_DB_URL;
if (!dbUrl) {
  console.error("Set SUPABASE_DB_URL to run the seed.");
  process.exit(1);
}

const publishedAt = "2026-12-14T00:00:00.000Z";
const lastReviewed = "2026-12-14";

const client = new pg.Client({ connectionString: dbUrl });
await client.connect();

let inserted = 0;
let skipped = 0;

try {
  for (const article of seed) {
    const file = join(root, "src", "content", "articles", `${article.slug}.mdx`);
    let content;
    try {
      content = readFileSync(file, "utf8");
    } catch {
      console.error(`✗ Missing MDX file for ${article.slug} — run before deleting content files.`);
      process.exit(1);
    }

    const existing = await client.query(
      "select id from public.articles where slug = $1",
      [article.slug]
    );
    if (existing.rows.length > 0) {
      console.log(`- ${article.slug} (already seeded, skipping)`);
      skipped++;
      continue;
    }

    await client.query(
      `insert into public.articles
        (slug, title, description, category, content, author, status,
         sources, published_at, last_reviewed, version)
       values ($1, $2, $3, $4, $5, $6, 'published', $7::jsonb, $8, $9, 1)`,
      [
        article.slug,
        article.title,
        article.description,
        article.category,
        content.trim(),
        article.author,
        JSON.stringify(article.sources),
        publishedAt,
        lastReviewed,
      ]
    );
    console.log(`✓ ${article.slug}`);
    inserted++;
  }

  const count = await client.query("select count(*)::int as n from public.articles");
  console.log(`\nDone. Inserted ${inserted}, skipped ${skipped}. Total articles in DB: ${count.rows[0].n}`);
} finally {
  await client.end();
}
