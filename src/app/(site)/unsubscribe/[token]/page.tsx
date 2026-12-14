import type { Metadata } from "next";
import { Suspense } from "react";
import { UnsubscribeConfirm } from "@/components/newsletter/UnsubscribeConfirm";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Unsubscribe",
  robots: { index: false, follow: false },
};

async function UnsubscribeContent({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <UnsubscribeConfirm token={token} />;
}

export default function UnsubscribePage({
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
          <UnsubscribeContent params={params} />
        </Suspense>
      </div>
    </Container>
  );
}
