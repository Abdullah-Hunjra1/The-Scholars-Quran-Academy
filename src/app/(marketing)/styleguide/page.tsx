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
  { name: "ivory-50", hex: "#FAF6EC", bg: "bg-ivory-50", text: "text-ink-900", border: true },
  { name: "ivory-100", hex: "#F3ECDA", bg: "bg-ivory-100", text: "text-ink-900", border: true },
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
          <h3 className="font-serif text-h3 mb-6">1. Color Design Tokens</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {COLOR_TOKENS.map((token) => (
              <div
                key={token.name}
                className={`rounded-card p-4 shadow-subtle ${token.bg} ${token.text} ${
                  token.border ? "border border-line" : ""
                }`}
              >
                <div className="font-semibold text-sm font-sans">{token.name}</div>
                <div className="text-xs opacity-80 font-mono mt-1">{token.hex}</div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3. Typography Scale */}
      <Section tone="ivory">
        <Container className="space-y-8">
          <h3 className="font-serif text-h3">2. Typography Scale</h3>

          <div className="border border-line rounded-card p-6 bg-white space-y-6">
            <div>
              <span className="text-xs font-mono text-muted uppercase">
                H1 Fluid (36px to 56px, Fraunces)
              </span>
              <h1 className="font-serif text-h1 mt-1">
                The Scholars Quran Academy
              </h1>
            </div>

            <div className="border-t border-line pt-4">
              <span className="text-xs font-mono text-muted uppercase">
                H2 Fluid (28px to 40px, Fraunces)
              </span>
              <h2 className="font-serif text-h2 mt-1">
                Structured Quran Recitation &amp; Tajweed
              </h2>
            </div>

            <div className="border-t border-line pt-4">
              <span className="text-xs font-mono text-muted uppercase">
                H3 (20px to 24px, Fraunces)
              </span>
              <h3 className="font-serif text-h3 mt-1">
                One-to-One Interactive Mentorship
              </h3>
            </div>

            <div className="border-t border-line pt-4">
              <span className="text-xs font-mono text-muted uppercase">
                Lead Paragraph (18px-20px, DM Sans)
              </span>
              <p className="text-lead text-muted mt-1 max-w-[65ch]">
                Every student receives individual attention tailored to their learning speed,
                ensuring proper pronunciation and deep spiritual appreciation.
              </p>
            </div>

            <div className="border-t border-line pt-4">
              <span className="text-xs font-mono text-muted uppercase">
                Body Text (16px, line-height 1.7, DM Sans)
              </span>
              <p className="text-body text-text mt-1 max-w-[70ch]">
                Our curriculum progresses naturally from Noorani Qaida to full Quran reading,
                incorporating phonetics, Tajweed rules, and foundational Islamic etiquette.
              </p>
            </div>

            <div className="border-t border-line pt-4">
              <span className="text-xs font-mono text-muted uppercase">
                Arabic Text (Amiri, dir=rtl)
              </span>
              <p
                lang="ar"
                dir="rtl"
                className="font-arabic text-2xl text-ink-900 mt-2 text-right"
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
          <h3 className="font-serif text-h3 mb-6">3. Button Primitives &amp; Variants</h3>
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
            <Button variant="link">
              Text Link with Arrow
            </Button>
          </div>

          <div className="mt-8 bg-ink-900 p-6 rounded-card flex flex-wrap items-center gap-4">
            <span className="text-xs font-mono text-gold-500 uppercase w-full">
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
        <GeometricPattern className="text-gold-500/10" patternId="styleguide-pattern" />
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
