export type Faq = {
  q: string;
  a: string;
};

export type FaqCategory = {
  category: string;
  items: Faq[];
};

export const faqCategories: FaqCategory[] = [
  {
    category: "About RecoverIntel",
    items: [
      {
        q: "What is RecoverIntel?",
        a: "RecoverIntel is a free financial information, consumer awareness and market research platform.",
      },
      {
        q: "Who operates RecoverIntel?",
        a: "RecoverIntel is a trading name of AI Geeks Limited, which also operates an AI-powered trading software business.",
      },
      {
        q: "Is RecoverIntel a government organization?",
        a: "No. RecoverIntel is a privately operated informational platform.",
      },
      {
        q: "Do I need to pay for educational information?",
        a: "No. Our public educational resources are free.",
      },
    ],
  },
  {
    category: "Financial Fraud and Recovery",
    items: [
      {
        q: "Can RecoverIntel recover my money?",
        a: "No. RecoverIntel does not recover funds, manage claims or negotiate financial settlements.",
      },
      {
        q: "Can you tell me whether I have been scammed?",
        a: "We provide general information about warning signs but do not investigate or determine individual cases.",
      },
      {
        q: "Someone says they have located my missing funds. Should I trust them?",
        a: "Independently verify the claim and the organization's identity before making any payment or providing personal information.",
      },
      {
        q: "Can a new investment recover my previous losses?",
        a: "No investment or trading software can guarantee recovery of previous losses.",
      },
      {
        q: "Should I pay a fee to release my funds?",
        a: "Do not pay an unexpected fee solely because someone promises that it will release funds. Seek independent verification.",
      },
      {
        q: "Can RecoverIntel contact my bank or broker?",
        a: "No. RecoverIntel does not represent consumers or intervene in financial disputes.",
      },
    ],
  },
  {
    category: "Consumer Research and Privacy",
    items: [
      {
        q: "Why do you collect consumer experiences?",
        a: "To understand recurring financial platform concerns and support consumer research and statistical analysis.",
      },
      {
        q: "Can I submit my experience anonymously?",
        a: "Yes. Providing contact information is optional.",
      },
      {
        q: "Do you require bank statements or identity documents?",
        a: "No. Our standard research questionnaire does not require these documents.",
      },
      {
        q: "Will someone contact me after I submit information?",
        a: "Research follow-up is subject to the relevant permissions and disclosed purposes.",
      },
      {
        q: "Will my experience be published?",
        a: "Research findings may be published in aggregated or appropriately anonymized formats. Identifiable experiences must not be published without an appropriate legal basis and permission where required.",
      },
      {
        q: "Can I request access to or deletion of my personal information?",
        a: "Yes. Data rights requests can be submitted through our designated privacy contact channel, subject to applicable law.",
      },
    ],
  },
  {
    category: "Financial Education",
    items: [
      {
        q: "Does company registration prove financial authorization?",
        a: "No. Corporate registration and regulatory authorization are different.",
      },
      {
        q: "Can artificial intelligence guarantee trading profits?",
        a: "No. AI and automated trading systems cannot eliminate financial market risk.",
      },
      {
        q: "Does a regulated broker guarantee that I will not lose money?",
        a: "No. Regulatory authorization does not eliminate investment risk.",
      },
      {
        q: "Where can I report suspected fraud?",
        a: "Visit our Official Resources directory to find recognized reporting organizations in your jurisdiction.",
      },
    ],
  },
];
