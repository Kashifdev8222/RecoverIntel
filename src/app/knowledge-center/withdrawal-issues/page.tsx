import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Withdrawal Problems",
  description: "Understanding account restrictions, withdrawal difficulties and unexpected fees.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Withdrawal Problems"
      phase="Phase 2"
      description="Understanding account restrictions, withdrawal difficulties and unexpected fees."
    />
  );
}
