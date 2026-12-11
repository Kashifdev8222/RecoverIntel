import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Digital Security",
  description: "Protect your accounts and personal data.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Digital Security"
      phase="Phase 3"
      description="Protect your accounts and personal data."
    />
  );
}
