import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Financial Safety Assessment",
  description: "A free, anonymous, interactive educational assessment that runs entirely in your browser.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Financial Safety Assessment"
      phase="Phase 4"
      description="A free, anonymous, interactive educational assessment that runs entirely in your browser."
    />
  );
}
