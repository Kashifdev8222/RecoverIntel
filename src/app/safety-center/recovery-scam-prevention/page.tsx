import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Recovery Scam Prevention",
  description: "Protect yourself from repeat victimization.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Recovery Scam Prevention"
      phase="Phase 3"
      description="Protect yourself from repeat victimization."
    />
  );
}
