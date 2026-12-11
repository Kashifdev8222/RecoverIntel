// Generates placeholder pages for routes that are not yet built.
// Each placeholder is replaced by the real page in its phase.
// Run: node scripts/gen-placeholders.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// [route, title, phase, description]
const pages = [
  ["knowledge-center", "Knowledge Center", "Phase 2", "Six categories of educational articles: fraud awareness, withdrawal issues, recovery scam prevention, broker verification, digital security and financial education."],
  ["knowledge-center/fraud-awareness", "Investment Fraud Awareness", "Phase 2", "How to recognize misleading investment schemes and their common warning signs."],
  ["knowledge-center/withdrawal-issues", "Withdrawal Problems", "Phase 2", "Understanding account restrictions, withdrawal difficulties and unexpected fees."],
  ["knowledge-center/recovery-scam-prevention", "Recovery Scam Prevention", "Phase 2", "How to identify individuals and companies that target consumers who have previously experienced financial losses."],
  ["knowledge-center/broker-verification", "Broker Verification", "Phase 2", "How to check publicly available corporate and regulatory information before engaging with financial service providers."],
  ["knowledge-center/digital-security", "Digital Security", "Phase 2", "How to protect your personal information, financial accounts and digital devices."],
  ["knowledge-center/financial-education", "Financial Education", "Phase 2", "Build financial awareness and understand market risks."],
  ["safety-center", "Financial Safety Center", "Phase 3", "The 10 golden rules of financial safety, emergency guidance and protection guides."],
  ["safety-center/avoid-being-scammed-again", "Avoid Being Scammed Again", "Phase 3", "Practical guidance for individuals who have previously experienced financial fraud."],
  ["safety-center/recovery-scam-prevention", "Recovery Scam Prevention", "Phase 3", "Protect yourself from repeat victimization."],
  ["safety-center/digital-security", "Digital Security", "Phase 3", "Protect your accounts and personal data."],
  ["safety-center/assessment", "Financial Safety Assessment", "Phase 4", "A free, anonymous, interactive educational assessment that runs entirely in your browser."],
  ["safety-center/quiz", "Financial Fraud Awareness Quiz", "Phase 4", "Test your knowledge of common financial fraud warning signs in about two minutes."],
  ["safety-center/verification-checklist", "Company Verification Checklist", "Phase 4", "An interactive 12-point checklist to complete before making any financial commitment."],
  ["research", "Consumer Research", "Phase 5", "How voluntarily shared consumer experiences support public awareness and market research."],
  ["research/share-your-experience", "Share Your Experience", "Phase 5", "A voluntary, free consumer research questionnaire. Anonymous submissions are welcome."],
  ["research/methodology", "Research Methodology", "Phase 5", "How RecoverIntel collects, reviews and publishes consumer research information."],
  ["research/statistics", "Market Research & Statistics", "Phase 5", "Aggregated and anonymized findings from voluntarily submitted consumer experiences."],
  ["official-resources", "Official Resources", "Phase 5", "A directory of recognized financial regulators, consumer protection organizations and official reporting channels."],
  ["about", "About Us", "Phase 1", "RecoverIntel is a free financial information, consumer awareness and market research platform."],
  ["about/mission", "Our Mission", "Phase 1", "Why RecoverIntel exists and what we aim to achieve."],
  ["about/transparency", "Corporate Transparency", "Phase 1", "Who operates RecoverIntel and how we handle consumer information."],
  ["faq", "Frequently Asked Questions", "Phase 1", "Searchable answers about RecoverIntel, financial fraud, recovery scams and consumer research."],
  ["contact", "Contact Us", "Phase 1", "How to reach the RecoverIntel team."],
  ["privacy-policy", "Privacy Policy", "Phase 1", "How RecoverIntel handles personal information."],
  ["terms-and-conditions", "Terms & Conditions", "Phase 1", "The terms governing the use of the RecoverIntel website."],
  ["cookie-policy", "Cookie Policy", "Phase 1", "How cookies and similar technologies are used on this website."],
  ["legal-disclaimer", "Legal Disclaimer", "Phase 1", "Important limitations of the information published on RecoverIntel."],
  ["data-rights", "Data Rights", "Phase 1", "How to exercise your data protection rights."],
];

for (const [route, title, phase, description] of pages) {
  const segments = route.split("/");
  const depth = segments.length + 1;
  const rel = "../".repeat(depth);
  const file = join(root, "src", "app", ...segments, "page.tsx");
  const content = `import type { Metadata } from "next";
import { PlaceholderPage } from "${rel}components/PlaceholderPage";

export const metadata: Metadata = {
  title: "${title}",
  description: "${description}",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="${title}"
      phase="${phase}"
      description="${description}"
    />
  );
}
`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content, "utf8");
  console.log(`✓ ${route}`);
}

console.log(`\nGenerated ${pages.length} placeholder pages.`);
