import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Company Verification Checklist",
  description: "An interactive 12-point checklist to complete before making any financial commitment.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Company Verification Checklist"
      phase="Phase 4"
      description="An interactive 12-point checklist to complete before making any financial commitment."
    />
  );
}
