import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Broker Verification",
  description: "How to check publicly available corporate and regulatory information before engaging with financial service providers.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Broker Verification"
      phase="Phase 2"
      description="How to check publicly available corporate and regulatory information before engaging with financial service providers."
    />
  );
}
