import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";

function HeaderFallback() {
  return (
    <div className="border-b border-slate-200 bg-white">
      <Container className="flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-900 text-teal-300">
            <ShieldCheck className="size-5" aria-hidden />
          </span>
          <span className="text-lg font-bold tracking-tight text-brand-950">
            RecoverIntel
          </span>
        </Link>
      </Container>
    </div>
  );
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<HeaderFallback />}>
        <Header />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
