import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Market Research & Statistics",
  description: "Aggregated and anonymized findings from voluntarily submitted consumer experiences.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Market Research & Statistics"
      phase="Phase 5"
      description="Aggregated and anonymized findings from voluntarily submitted consumer experiences."
    />
  );
}
