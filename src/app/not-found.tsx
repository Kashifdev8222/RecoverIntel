import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";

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
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <LinkButton href="/" variant="secondary">
          Back to Home
        </LinkButton>
        <LinkButton href="/knowledge-center">Knowledge Center</LinkButton>
      </div>
    </Container>
  );
}
