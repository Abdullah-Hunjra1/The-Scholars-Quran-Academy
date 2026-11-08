import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about online Quran classes, the 3-day free trial, schedules, and tuition.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <Section tone="ivory">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="Help &amp; Answers"
          title="Frequently Asked Questions"
          description="Everything you need to know about our classes, trial process, and tutoring method. Full interactive FAQ accordion will be implemented in Phase 5."
        />

        <div className="space-y-4">
          <div className="border-line rounded-card border bg-white p-6">
            <h3 className="text-ink-900 mb-2 font-serif text-lg font-semibold">
              How does the 3-day free trial work?
            </h3>
            <p className="text-muted text-sm leading-relaxed">
              You receive three full 1-on-1 sessions at no cost. During these
              sessions, the tutor assesses the student, introduces our
              curriculum, and determines the ideal pace.
            </p>
          </div>

          <div className="border-line rounded-card border bg-white p-6">
            <h3 className="text-ink-900 mb-2 font-serif text-lg font-semibold">
              Are classes conducted one-on-one?
            </h3>
            <p className="text-muted text-sm leading-relaxed">
              Yes, all our regular classes are strictly private one-on-one
              sessions to ensure maximum attention and focused Tajweed
              correction.
            </p>
          </div>

          <div className="border-line rounded-card border bg-white p-6">
            <h3 className="text-ink-900 mb-2 font-serif text-lg font-semibold">
              Why is there no public pricing page?
            </h3>
            <p className="text-muted text-sm leading-relaxed">
              Class schedules and days per week vary depending on individual
              requirements. Customized fee options are discussed directly during
              your free trial.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button href="/free-trial" variant="primary" size="lg">
            Start Your Free Trial
          </Button>
        </div>
      </Container>
    </Section>
  );
}
