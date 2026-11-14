import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/shared/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { faqsData } from "@/data/faqs";

export function FaqPreview() {
  const featured = faqsData.filter((f) => f.featured).slice(0, 5);

  return (
    <Section
      tone="sand"
      aria-labelledby="faq-heading"
      className="py-16 md:py-24"
    >
      <Container>
        {/* Heading */}
        <Reveal>
          <span className="mb-3 inline-block font-sans text-xs font-bold tracking-[0.18em] uppercase text-gold-700 sm:text-sm">
            Questions
          </span>
          <h2
            id="faq-heading"
            className="text-h2 max-w-xl font-serif font-semibold tracking-tight text-ink-900"
          >
            Before you book.
          </h2>
        </Reveal>

        {/* Accordion */}
        <Reveal delay={0.08}>
          <div className="mt-10 max-w-2xl">
            <Accordion items={featured} />
          </div>
        </Reveal>

        {/* See all link */}
        <Reveal delay={0.14}>
          <div className="mt-8">
            <Button href="/faq" variant="link" showArrow>
              See all questions
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
