import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { GeometricPattern } from "@/components/shared/GeometricPattern";
import { Reveal } from "@/components/shared/Reveal";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <div>
      {/* Temporary minimal hero for Phase 1 layout validation */}
      <Section tone="ivory" className="relative pt-20 pb-24 md:pt-28 md:pb-32">
        <GeometricPattern className="text-gold-500/[0.04]" />
        <Container className="relative z-10 text-center">
          <Reveal>
            <span className="inline-block text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.2em] text-gold-700 mb-4">
              Online Quran &amp; Arabic Academy
            </span>
            <h1 className="font-serif text-h1 font-semibold text-ink-900 max-w-4xl mx-auto leading-tight">
              Live One-to-One Quran Learning for Kids and Adults Worldwide
            </h1>
            <p className="mt-6 text-lead text-muted max-w-2xl mx-auto font-sans leading-relaxed">
              Personalized Tajweed, Noorani Qaida, and Arabic classes conducted by
              qualified tutors from Islamabad. Experience our structured teaching
              method with a free 3-day trial.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="/free-trial" variant="primary" size="lg">
                Book a Free Trial ({siteConfig.trial.duration})
              </Button>
              <Button href="/courses" variant="outline" size="lg">
                Explore Courses
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </div>
  );
}
