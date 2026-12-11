import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Research Methodology",
  description: "How RecoverIntel collects, reviews and publishes consumer research information.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Research Methodology"
      phase="Phase 5"
      description="How RecoverIntel collects, reviews and publishes consumer research information."
    />
  );
}
