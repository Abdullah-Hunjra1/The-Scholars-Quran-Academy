import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/shared/Reveal";

export function WhoWeTeachSection() {
  return (
    <Section
      tone="ivory"
      aria-labelledby="who-we-teach-heading"
      className="py-16 md:py-24"
    >
      <Container>
        {/* Section heading */}
        <Reveal>
          <span className="mb-3 inline-block font-sans text-xs font-bold tracking-[0.18em] uppercase text-gold-700 sm:text-sm">
            Who we teach
          </span>
          <h2
            id="who-we-teach-heading"
            className="text-h2 max-w-xl font-serif font-semibold tracking-tight text-ink-900"
          >
            A calm place to learn, at any age.
          </h2>
        </Reveal>

        {/* Two-column split */}
        <div className="mt-12 grid grid-cols-1 gap-y-10 md:grid-cols-[1fr_1px_1fr] md:gap-x-12 lg:gap-x-16">
          {/* For children */}
          <Reveal delay={0.05}>
            <div>
              <h3 className="mb-4 font-serif text-h3 font-semibold text-ink-900">
                For children
              </h3>
              <p className="max-w-[55ch] font-sans text-base leading-relaxed text-muted">
                Children begin with the Arabic letters and short lessons that
                keep their attention. Tell us your child&apos;s age and current
                level when you book, and the first classes are planned around
                it.
              </p>
            </div>
          </Reveal>

          {/* Vertical hairline — hidden on mobile */}
          <span
            aria-hidden="true"
            className="hidden md:block md:w-px md:self-stretch md:bg-gold-500/30"
          />

          {/* For adults */}
          <Reveal delay={0.1}>
            <div>
              <h3 className="mb-4 font-serif text-h3 font-semibold text-ink-900">
                For adults
              </h3>
              <p className="max-w-[55ch] font-sans text-base leading-relaxed text-muted">
                Whether you are starting from zero or returning to the Quran
                after years away, lessons move at your pace. Learn to read with
                Tajweed, begin memorising, or study the meaning, at times that
                fit around work and family.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
