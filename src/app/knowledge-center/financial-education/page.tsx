import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Financial Education",
  description: "Build financial awareness and understand market risks.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Financial Education"
      phase="Phase 2"
      description="Build financial awareness and understand market risks."
    />
  );
}
