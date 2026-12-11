import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Investment Fraud Awareness",
  description: "How to recognize misleading investment schemes and their common warning signs.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Investment Fraud Awareness"
      phase="Phase 2"
      description="How to recognize misleading investment schemes and their common warning signs."
    />
  );
}
