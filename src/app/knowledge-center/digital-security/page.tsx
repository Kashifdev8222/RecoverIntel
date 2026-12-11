import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Digital Security",
  description: "How to protect your personal information, financial accounts and digital devices.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Digital Security"
      phase="Phase 2"
      description="How to protect your personal information, financial accounts and digital devices."
    />
  );
}
