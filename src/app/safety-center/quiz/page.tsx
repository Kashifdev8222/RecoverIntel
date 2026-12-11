import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Financial Fraud Awareness Quiz",
  description: "Test your knowledge of common financial fraud warning signs in about two minutes.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Financial Fraud Awareness Quiz"
      phase="Phase 4"
      description="Test your knowledge of common financial fraud warning signs in about two minutes."
    />
  );
}
