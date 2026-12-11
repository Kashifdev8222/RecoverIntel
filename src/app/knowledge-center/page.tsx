import type { Metadata } from "next";
import { PlaceholderPage } from "../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Knowledge Center",
  description: "Six categories of educational articles: fraud awareness, withdrawal issues, recovery scam prevention, broker verification, digital security and financial education.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Knowledge Center"
      phase="Phase 2"
      description="Six categories of educational articles: fraud awareness, withdrawal issues, recovery scam prevention, broker verification, digital security and financial education."
    />
  );
}
