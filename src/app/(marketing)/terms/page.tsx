import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: `Terms and conditions for enrolling in classes at ${siteConfig.name}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Section tone="ivory">
      <Container className="max-w-3xl">
        <h1 className="text-h2 text-ink-900 mb-6 font-serif">
          Terms of Service
        </h1>
        <div className="text-body text-text space-y-4 leading-relaxed">
          <p>
            Welcome to {siteConfig.name}. By accessing our website or enrolling
            in our online Quran and Arabic tutoring programs, you agree to
            comply with our guidelines and code of conduct.
          </p>
          <p>
            Classes are scheduled mutually between tutor and student.
            Attendance, punctuality, and respectful conduct are required to
            maintain enrollment.
          </p>
          <p className="text-muted text-sm">
            Last updated: November 2026. Full terms will be finalized in Phase
            5.
          </p>
        </div>
      </Container>
    </Section>
  );
}
