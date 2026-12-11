import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Share Your Experience",
  description: "A voluntary, free consumer research questionnaire. Anonymous submissions are welcome.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Share Your Experience"
      phase="Phase 5"
      description="A voluntary, free consumer research questionnaire. Anonymous submissions are welcome."
    />
  );
}
