export type CategorySlug =
  | "fraud-awareness"
  | "withdrawal-issues"
  | "recovery-scam-prevention"
  | "broker-verification"
  | "digital-security"
  | "financial-education";

export type Category = {
  slug: CategorySlug;
  title: string;
  tagline: string;
  description: string;
  seoTitle: string;
};

export const categories: Category[] = [
  {
    slug: "fraud-awareness",
    title: "Fraud Awareness",
    tagline: "Recognize misleading financial schemes.",
    description:
      "Learn how fraudulent investment schemes operate, how to recognize common warning signs and how to protect yourself before any money changes hands.",
    seoTitle: "How to Recognize Online Investment Scams",
  },
  {
    slug: "withdrawal-issues",
    title: "Withdrawal Issues",
    tagline: "Understand common withdrawal problems.",
    description:
      "Understand account restrictions, withdrawal difficulties, unexpected fees and other common issues reported by users of online trading platforms.",
    seoTitle: "Trading Platform Withdrawal Problems – Consumer Guide",
  },
  {
    slug: "recovery-scam-prevention",
    title: "Recovery Scam Prevention",
    tagline: "Protect yourself from repeat victimization.",
    description:
      "Learn how to identify individuals and companies that target consumers who have previously experienced financial losses — and how to avoid further harm.",
    seoTitle: "Recovery Scam Warning Signs and Prevention Guide",
  },
  {
    slug: "broker-verification",
    title: "Broker Verification",
    tagline: "Learn to verify financial companies.",
    description:
      "Discover how to check publicly available corporate and regulatory information before engaging with financial service providers.",
    seoTitle: "How to Verify a Broker or Financial Company",
  },
  {
    slug: "digital-security",
    title: "Digital Security",
    tagline: "Protect your accounts and personal data.",
    description:
      "Learn how to protect your personal information, financial accounts, cryptocurrency wallets and digital devices from fraud and unauthorized access.",
    seoTitle: "Digital Financial Security and Wallet Protection",
  },
  {
    slug: "financial-education",
    title: "Financial Education",
    tagline: "Build financial awareness and knowledge.",
    description:
      "Build financial awareness and understand market risks, including the realistic limitations of automated and AI-based trading technologies.",
    seoTitle: "Financial Education: Markets, Risks and AI Trading",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
