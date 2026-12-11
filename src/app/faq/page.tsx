import type { Metadata } from "next";
import { FaqSection } from "@/components/faq/FaqSection";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Searchable answers about RecoverIntel, financial fraud, recovery scams, consumer research and financial education.",
};

export default function FaqPage() {
  return <FaqSection />;
}
