export const site = {
  name: "RecoverIntel",
  // Placeholder domain — update when the production domain is known.
  url: "https://www.recoverintel.com",
  tagline: "Information. Awareness. Protection.",
  description:
    "RecoverIntel provides free financial fraud awareness resources, trading platform information, recovery scam prevention guides and consumer research. Learn how to recognize risks and protect yourself.",
  operator: "AI Geeks Limited",
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
  /** Dropdown alignment on desktop — right-aligned for the last menu items. */
  align?: "left" | "right";
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Knowledge Center",
    href: "/knowledge-center",
    children: [
      {
        label: "Investment Fraud Awareness",
        href: "/knowledge-center/fraud-awareness",
      },
      {
        label: "Withdrawal Problems",
        href: "/knowledge-center/withdrawal-issues",
      },
      {
        label: "Recovery Scam Prevention",
        href: "/knowledge-center/recovery-scam-prevention",
      },
      {
        label: "Broker Verification",
        href: "/knowledge-center/broker-verification",
      },
      {
        label: "Digital Security",
        href: "/knowledge-center/digital-security",
      },
      {
        label: "Financial Education",
        href: "/knowledge-center/financial-education",
      },
    ],
  },
  {
    label: "Financial Safety Center",
    href: "/safety-center",
    children: [
      {
        label: "Avoid Being Scammed Again",
        href: "/safety-center/avoid-being-scammed-again",
      },
      {
        label: "Recovery Scam Prevention",
        href: "/safety-center/recovery-scam-prevention",
      },
      {
        label: "Digital Security",
        href: "/safety-center/digital-security",
      },
      {
        label: "Financial Safety Assessment",
        href: "/safety-center/assessment",
      },
      {
        label: "Financial Awareness Quiz",
        href: "/safety-center/quiz",
      },
      {
        label: "Company Verification Checklist",
        href: "/safety-center/verification-checklist",
      },
    ],
  },
  {
    label: "Consumer Research",
    href: "/research",
    children: [
      {
        label: "Share Your Experience",
        href: "/research/share-your-experience",
      },
      { label: "Research Methodology", href: "/research/methodology" },
      {
        label: "Market Research & Statistics",
        href: "/research/statistics",
      },
    ],
  },
  {
    label: "Official Resources",
    href: "/official-resources",
    align: "right",
    children: [
      {
        label: "Financial Regulators",
        href: "/official-resources#regulators",
      },
      {
        label: "Consumer Protection Organizations",
        href: "/official-resources#consumer-protection",
      },
      {
        label: "Official Fraud Reporting Resources",
        href: "/official-resources#reporting",
      },
    ],
  },
  {
    label: "About Us",
    href: "/about",
    align: "right",
    children: [
      { label: "Our Mission", href: "/about/mission" },
      { label: "Corporate Transparency", href: "/about/transparency" },
      {
        label: "Frequently Asked Questions",
        href: "/faq",
      },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export const legalNav = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Legal Disclaimer", href: "/legal-disclaimer" },
  { label: "Data Rights", href: "/data-rights" },
];
