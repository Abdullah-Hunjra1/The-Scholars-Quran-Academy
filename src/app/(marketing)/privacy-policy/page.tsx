import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy and data practices for ${siteConfig.name}.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <Section tone="ivory">
      <Container className="max-w-3xl">
        <h1 className="text-h2 text-ink-900 mb-6 font-serif">Privacy Policy</h1>
        <div className="text-body text-text space-y-4 leading-relaxed">
          <p>
            At {siteConfig.name}, we value and respect the privacy of our
            students, parents, and website visitors.
          </p>
          <p>
            Any contact information provided during free-trial bookings or
            general inquiries is used solely for coordinating online sessions
            and communicating schedule updates. We do not sell, rent, or
            distribute personal information to third parties.
          </p>
          <p className="text-muted text-sm">
            Last updated: November 2026. Full legal terms will be finalized in
            Phase 5.
          </p>
        </div>
      </Container>
    </Section>
  );
}
