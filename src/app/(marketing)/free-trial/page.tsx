import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Book a Free Trial (3 Days)",
  description:
    "Start your 3-day free trial at The Scholars Quran Academy. Experience live 1-on-1 Quran and Arabic classes with zero commitment.",
  path: "/free-trial",
});

export default function FreeTrialPage() {
  const waUrl = `https://wa.me/${siteConfig.contact.whatsapp.number}?text=${encodeURIComponent(
    siteConfig.contact.whatsapp.defaultMessage
  )}`;

  return (
    <Section tone="ivory">
      <Container className="max-w-2xl text-center">
        <SectionHeading
          align="center"
          eyebrow="No Obligation"
          title="Book Your 3-Day Free Trial"
          description="Experience personalized one-on-one Quran tuition before making any commitments. The free trial form will be integrated in Phase 4."
        />

        <div className="border-line rounded-card mb-8 space-y-4 border bg-white p-8 text-left">
          <h3 className="text-ink-900 font-serif text-lg font-semibold">
            What Happens in the Free Trial?
          </h3>
          <ul className="text-muted list-inside list-disc space-y-2 text-sm">
            <li>Assessment of current Quran reading level</li>
            <li>Interactive live lesson with a qualified tutor</li>
            <li>Personalized curriculum recommendation</li>
            <li>Discussion of flexible schedules matching your timezone</li>
          </ul>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={waUrl} external variant="gold" size="lg">
            Book via WhatsApp Now
          </Button>
          <Button href="/courses" variant="outline" size="lg">
            Browse Courses First
          </Button>
        </div>
      </Container>
    </Section>
  );
}
