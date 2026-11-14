import { type Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqsData, type FaqGroup } from "@/data/faqs";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/shared/Reveal";
import { JsonLd } from "@/components/shared/JsonLd";
import { FinalCta } from "@/components/sections/home/FinalCta";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about our one-to-one online Quran classes: the free trial, fees, who can join, what you need and learning from outside Pakistan.",
  path: "/faq",
});

const FAQ_GROUPS: { name: FaqGroup; id: string }[] = [
  { name: "Getting started", id: "getting-started" },
  { name: "Classes", id: "classes" },
  { name: "Fees and location", id: "fees-and-location" },
];

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqsData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />

      {/* ── 1. Page Hero ── */}
      <PageHero
        tone="ink"
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Answers to common questions before you book a free trial."
      />

      {/* ── 2. FAQ Groups ── */}
      <Section
        tone="ivory"
        aria-labelledby="faq-list-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <h2 id="faq-list-heading" className="sr-only">
            All Questions and Answers
          </h2>

          <div className="mx-auto max-w-3xl space-y-16">
            {FAQ_GROUPS.map((group, groupIdx) => {
              const groupFaqs = faqsData.filter((f) => f.group === group.name);

              return (
                <section
                  key={group.id}
                  id={group.id}
                  aria-labelledby={`${group.id}-heading`}
                >
                  <Reveal delay={0.06 * groupIdx}>
                    <h2
                      id={`${group.id}-heading`}
                      className="font-serif text-h2 font-semibold tracking-tight text-ink-900 border-b border-line pb-4"
                    >
                      {group.name}
                    </h2>
                  </Reveal>

                  <div className="mt-6">
                    <Accordion items={groupFaqs} />
                  </div>
                </section>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* ── 3. Final CTA ── */}
      <FinalCta />
    </>
  );
}
