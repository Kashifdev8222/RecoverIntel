import type { Metadata } from "next";
import { PlaceholderPage } from "../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Consumer Research",
  description: "How voluntarily shared consumer experiences support public awareness and market research.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Consumer Research"
      phase="Phase 5"
      description="How voluntarily shared consumer experiences support public awareness and market research."
    />
  );
}
