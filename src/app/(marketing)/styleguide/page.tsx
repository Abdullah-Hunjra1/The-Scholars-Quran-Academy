// NOTE: This styleguide is for design system verification in development only.
// It MUST be deleted or removed from production before launch.

import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { GeometricPattern } from "@/components/shared/GeometricPattern";
import { Reveal } from "@/components/shared/Reveal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Design System & Styleguide (Dev Only)",
  noIndex: true,
});

const COLOR_TOKENS = [
  { name: "ink-900", hex: "#0F1A2B", bg: "bg-ink-900", text: "text-white" },
  { name: "ink-800", hex: "#172640", bg: "bg-ink-800", text: "text-white" },
  { name: "gold-500", hex: "#C8A24A", bg: "bg-gold-500", text: "text-ink-900" },
  { name: "gold-700", hex: "#8A6A1A", bg: "bg-gold-700", text: "text-white" },
  {
    name: "ivory-50",
    hex: "#FAF6EC",
    bg: "bg-ivory-50",
    text: "text-ink-900",
    border: true,
  },
  {
    name: "ivory-100",
    hex: "#F3ECDA",
    bg: "bg-ivory-100",
    text: "text-ink-900",
    border: true,
  },
  { name: "line", hex: "#E6DCC3", bg: "bg-line", text: "text-ink-900" },
  { name: "text", hex: "#1B2433", bg: "bg-text", text: "text-white" },
  { name: "muted", hex: "#5B6475", bg: "bg-muted", text: "text-white" },
  { name: "whatsapp", hex: "#25D366", bg: "bg-whatsapp", text: "text-white" },
  { name: "error", hex: "#B42318", bg: "bg-error", text: "text-white" },
  { name: "success", hex: "#1E7B4F", bg: "bg-success", text: "text-white" },
];

export default function StyleguidePage() {
  return (
    <div className="py-12">
      {/* 1. Header */}
      <Section tone="ivory">
        <Container>
          <SectionHeading
            eyebrow="Development Only"
            title="Design Tokens & Component Styleguide"
            description="Visual inspection of design tokens, typography, button variants, and primitives defined in PROJECT_BRIEF.md."
          />
        </Container>
      </Section>

      {/* 2. Color Tokens */}
      <Section tone="sand">
        <Container>
          <h3 className="text-h3 mb-6 font-serif">1. Color Design Tokens</h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {COLOR_TOKENS.map((token) => (
              <div
                key={token.name}
                className={`rounded-card shadow-subtle p-4 ${token.bg} ${token.text} ${
                  token.border ? "border-line border" : ""
                }`}
              >
                <div className="font-sans text-sm font-semibold">
                  {token.name}
                </div>
                <div className="mt-1 font-mono text-xs opacity-80">
                  {token.hex}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3. Typography Scale */}
      <Section tone="ivory">
        <Container className="space-y-8">
          <h3 className="text-h3 font-serif">2. Typography Scale</h3>

          <div className="border-line rounded-card space-y-6 border bg-white p-6">
            <div>
              <span className="text-muted font-mono text-xs uppercase">
                H1 Fluid (36px to 56px, Fraunces)
              </span>
              <h1 className="text-h1 mt-1 font-serif">
                The Scholars Quran Academy
              </h1>
            </div>

            <div className="border-line border-t pt-4">
              <span className="text-muted font-mono text-xs uppercase">
                H2 Fluid (28px to 40px, Fraunces)
              </span>
              <h2 className="text-h2 mt-1 font-serif">
                Structured Quran Recitation &amp; Tajweed
              </h2>
            </div>

            <div className="border-line border-t pt-4">
              <span className="text-muted font-mono text-xs uppercase">
                H3 (20px to 24px, Fraunces)
              </span>
              <h3 className="text-h3 mt-1 font-serif">
                One-to-One Interactive Mentorship
              </h3>
            </div>

            <div className="border-line border-t pt-4">
              <span className="text-muted font-mono text-xs uppercase">
                Lead Paragraph (18px-20px, DM Sans)
              </span>
              <p className="text-lead text-muted mt-1 max-w-[65ch]">
                Every student receives individual attention tailored to their
                learning speed, ensuring proper pronunciation and deep spiritual
                appreciation.
              </p>
            </div>

            <div className="border-line border-t pt-4">
              <span className="text-muted font-mono text-xs uppercase">
                Body Text (16px, line-height 1.7, DM Sans)
              </span>
              <p className="text-body text-text mt-1 max-w-[70ch]">
                Our curriculum progresses naturally from Noorani Qaida to full
                Quran reading, incorporating phonetics, Tajweed rules, and
                foundational Islamic etiquette.
              </p>
            </div>

            <div className="border-line border-t pt-4">
              <span className="text-muted font-mono text-xs uppercase">
                Arabic Text (Amiri, dir=rtl)
              </span>
              <p
                lang="ar"
                dir="rtl"
                className="font-arabic text-ink-900 mt-2 text-right text-2xl"
              >
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. Button Variants */}
      <Section tone="sand">
        <Container>
          <h3 className="text-h3 mb-6 font-serif">
            3. Button Primitives &amp; Variants
          </h3>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary" size="md">
              Primary Button (md)
            </Button>
            <Button variant="primary" size="lg">
              Primary Button (lg)
            </Button>
            <Button variant="outline" size="md">
              Outline Button
            </Button>
            <Button variant="link">Text Link with Arrow</Button>
          </div>

          <div className="bg-ink-900 rounded-card mt-8 flex flex-wrap items-center gap-4 p-6">
            <span className="text-gold-500 w-full font-mono text-xs uppercase">
              On Dark Background (ink-900):
            </span>
            <Button variant="gold" size="md">
              Gold Accent Button
            </Button>
            <Button variant="gold" size="lg">
              Gold Button (lg)
            </Button>
          </div>
        </Container>
      </Section>

      {/* 5. Geometric Pattern & Reveal Component */}
      <Section tone="ink">
        <GeometricPattern
          className="text-gold-500/10"
          patternId="styleguide-pattern"
        />
        <Container className="relative z-10 text-center">
          <Reveal>
            <SectionHeading
              isDark
              align="center"
              eyebrow="Motion & Patterns"
              title="Islamic Star Geometry & Reveal Animation"
              description="Subtle, low-opacity 8-fold star pattern rendered via SVG with accessible, staggered scroll reveals."
            />
            <Button variant="gold" size="md">
              Explore Islamic Architecture Pattern
            </Button>
          </Reveal>
        </Container>
      </Section>
    </div>
  );
}
