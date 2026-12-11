import type { Metadata } from "next";
import { PlaceholderPage } from "../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Financial Safety Center",
  description: "The 10 golden rules of financial safety, emergency guidance and protection guides.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Financial Safety Center"
      phase="Phase 3"
      description="The 10 golden rules of financial safety, emergency guidance and protection guides."
    />
  );
}
