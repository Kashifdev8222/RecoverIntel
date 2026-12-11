import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Recovery Scam Prevention",
  description: "How to identify individuals and companies that target consumers who have previously experienced financial losses.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Recovery Scam Prevention"
      phase="Phase 2"
      description="How to identify individuals and companies that target consumers who have previously experienced financial losses."
    />
  );
}
