import type { Metadata } from "next";
import { PlaceholderPage } from "../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Official Resources",
  description: "A directory of recognized financial regulators, consumer protection organizations and official reporting channels.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Official Resources"
      phase="Phase 5"
      description="A directory of recognized financial regulators, consumer protection organizations and official reporting channels."
    />
  );
}
