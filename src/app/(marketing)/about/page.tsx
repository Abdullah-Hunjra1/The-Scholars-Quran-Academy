import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about The Scholars Quran Academy, based in Islamabad, offering dedicated one-on-one Quran and Arabic tutoring worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <Section tone="ivory">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="Our Mission"
          title={`About ${siteConfig.name}`}
          description="Dedicated to authentic Quranic learning with focused one-on-one attention from qualified tutors."
        />

        <div className="space-y-6 text-body text-text leading-relaxed">
          <p>
            Based in {siteConfig.contact.address.formatted}, {siteConfig.name} provides
            structured, live one-on-one lessons for students around the world. Our teaching
            method focuses on proper Tajweed pronunciation, consistent Quran recitation,
            and building a lifelong connection with the Book of Allah.
          </p>

          <div className="p-6 bg-white border border-line rounded-card">
            <h3 className="font-serif text-lg font-semibold text-ink-900 mb-2">
              Faculty &amp; Leadership
            </h3>
            <p className="text-muted text-sm leading-relaxed">
              {siteConfig.founder.name} — {siteConfig.founder.role}
            </p>
            <p className="text-muted text-sm mt-2 leading-relaxed">
              {siteConfig.founder.bio}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
