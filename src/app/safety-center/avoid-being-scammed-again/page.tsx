import type { Metadata } from "next";
import { PlaceholderPage } from "../../../components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Avoid Being Scammed Again",
  description: "Practical guidance for individuals who have previously experienced financial fraud.",
};

export default function Page() {
  return (
    <PlaceholderPage
      title="Avoid Being Scammed Again"
      phase="Phase 3"
      description="Practical guidance for individuals who have previously experienced financial fraud."
    />
  );
}
