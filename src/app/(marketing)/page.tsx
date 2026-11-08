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
        <GeometricPattern className="text-gold-500/4" />
        <Container className="relative z-10 text-center">
          <Reveal>
            <span className="text-gold-700 mb-4 inline-block font-sans text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
              Online Quran &amp; Arabic Academy
            </span>
            <h1 className="text-h1 text-ink-900 mx-auto max-w-4xl font-serif leading-tight font-semibold">
              Live One-to-One Quran Learning for Kids and Adults Worldwide
            </h1>
            <p className="text-lead text-muted mx-auto mt-6 max-w-2xl font-sans leading-relaxed">
              Personalized Tajweed, Noorani Qaida, and Arabic classes conducted
              by qualified tutors from Islamabad. Experience our structured
              teaching method with a free 3-day trial.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
