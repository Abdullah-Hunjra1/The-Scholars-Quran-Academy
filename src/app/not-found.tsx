import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="bg-ivory-50 flex min-h-screen items-center justify-center">
      <Section tone="ivory" className="w-full">
        <Container className="max-w-lg text-center">
          <span className="text-gold-700 mb-2 block text-xs font-bold tracking-[0.2em] uppercase">
            404 — Page Not Found
          </span>
          <h1 className="text-h1 text-ink-900 mb-4 font-serif">
            Page Not Found
          </h1>
          <p className="text-body text-muted mb-8 leading-relaxed">
            The page you are looking for does not exist or may have been moved.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/" variant="primary" size="md">
              Return Home
            </Button>
            <Button href="/contact" variant="outline" size="md">
              Contact Us
            </Button>
          </div>
        </Container>
      </Section>
    </div>
  );
}
