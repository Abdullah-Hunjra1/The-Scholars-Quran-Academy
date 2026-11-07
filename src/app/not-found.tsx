import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ivory-50 flex items-center justify-center">
      <Section tone="ivory" className="w-full">
        <Container className="text-center max-w-lg">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-700 mb-2 block">
            404 — Page Not Found
          </span>
          <h1 className="font-serif text-h1 text-ink-900 mb-4">Page Not Found</h1>
          <p className="text-body text-muted mb-8 leading-relaxed">
            The page you are looking for does not exist or may have been moved.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
