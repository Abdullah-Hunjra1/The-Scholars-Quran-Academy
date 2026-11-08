import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with The Scholars Quran Academy via WhatsApp or email for class inquiries and registration.",
  path: "/contact",
});

export default function ContactPage() {
  const waUrl = `https://wa.me/${siteConfig.contact.whatsapp.number}?text=${encodeURIComponent(
    siteConfig.contact.whatsapp.defaultMessage
  )}`;

  return (
    <Section tone="ivory">
      <Container className="max-w-2xl">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact The Scholars"
          description="Have questions regarding courses, scheduling, or trials? Reach out directly."
        />

        <div className="border-line rounded-card space-y-6 border bg-white p-8">
          <div>
            <h3 className="text-ink-900 mb-1 font-serif text-lg font-semibold">
              WhatsApp (Instant Response)
            </h3>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-whatsapp text-base font-medium hover:underline"
            >
              {siteConfig.contact.whatsapp.display}
            </a>
          </div>

          <div className="border-line border-t pt-4">
            <h3 className="text-ink-900 mb-1 font-serif text-lg font-semibold">
              Email
            </h3>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="text-text hover:text-gold-700 text-base transition-colors"
            >
              {siteConfig.contact.email}
            </a>
          </div>

          <div className="border-line border-t pt-4">
            <h3 className="text-ink-900 mb-1 font-serif text-lg font-semibold">
              Academy Location
            </h3>
            <p className="text-muted text-sm">
              {siteConfig.contact.address.formatted} (
              {siteConfig.contact.address.scope})
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
