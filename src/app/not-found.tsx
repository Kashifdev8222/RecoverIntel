import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-6xl font-extrabold text-brand-200">404</p>
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-brand-950">
        Page not found
      </h1>
      <p className="mx-auto mt-3 max-w-md text-slate-600">
        The page you are looking for may have moved or no longer exists.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-lg bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
      >
        Back to Home
      </Link>
    </Container>
  );
}
