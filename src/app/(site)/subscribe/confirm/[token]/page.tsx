import type { Metadata } from "next";
import { Suspense } from "react";
import { ConfirmSubscription } from "@/components/newsletter/ConfirmSubscription";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Confirm Your Subscription",
  robots: { index: false, follow: false },
};

async function ConfirmContent({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <ConfirmSubscription token={token} />;
}

export default function ConfirmPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <Container className="py-24">
      <div className="mx-auto max-w-md">
        <Suspense
          fallback={
            <div className="h-64 animate-pulse rounded-2xl bg-slate-100" aria-hidden />
          }
        >
          <ConfirmContent params={params} />
        </Suspense>
      </div>
    </Container>
  );
}
