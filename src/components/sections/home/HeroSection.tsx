import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { GeometricPattern } from "@/components/shared/GeometricPattern";
import { Reveal } from "@/components/shared/Reveal";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const TRUST_ITEMS = [
  "Live one-to-one classes",
  "Children and adults",
  "Students worldwide",
];

export function HeroSection() {
  const waUrl = getWhatsAppUrl();

  return (
    <Section
      tone="ink"
      aria-labelledby="hero-heading"
      className="py-20 md:py-28 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ── Left: text ── */}
          <div>
            <Reveal duration={0.45}>
              <span className="mb-4 inline-block font-sans text-xs font-bold tracking-[0.18em] uppercase text-gold-500 sm:text-sm">
                Online Quran and Arabic classes
              </span>
            </Reveal>

            <Reveal delay={0.07} duration={0.5}>
              <h1
                id="hero-heading"
                className="text-h1 font-serif font-semibold tracking-tight text-ivory-50"
              >
                Online Quran classes, taught one-to-one.
              </h1>
            </Reveal>

            <Reveal delay={0.14} duration={0.5}>
              <p className="mt-5 max-w-[55ch] font-sans text-lead leading-relaxed text-ivory-50/80">
                Live private lessons in Noorani Qaida, Tajweed, Hifz, Arabic
                and Tafseer for children and adults, wherever you live. Begin
                with a 3-day free trial.
              </p>
            </Reveal>

            <Reveal delay={0.21} duration={0.5}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button href="/free-trial" variant="gold" size="lg">
                  Book your free trial
                </Button>
                <Button
                  href={waUrl}
                  external
                  variant="outline"
                  size="lg"
                  className="border-ivory-50/30 text-ivory-50 hover:border-gold-500 hover:bg-transparent hover:text-gold-500"
                >
                  Chat on WhatsApp
                </Button>
              </div>
            </Reveal>

            {/* Trust line */}
            <Reveal delay={0.28} duration={0.5}>
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                {TRUST_ITEMS.map((item, i) => (
                  <span key={item} className="flex items-center gap-x-3">
                    {i > 0 && (
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-gold-500"
                      />
                    )}
                    <span className="font-sans text-sm text-ivory-50/70">
                      {item}
                    </span>
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* ── Right: Bismillah panel ── */}
          <Reveal delay={0.18} duration={0.55} direction="left">
            <div
              className="relative flex flex-col items-center justify-center overflow-hidden rounded-card border border-gold-500/40 px-8 py-14 md:py-20"
              aria-hidden="true"
            >
              {/* Subtle geometric tile behind the text */}
              <GeometricPattern
                className="text-gold-500/[0.09]"
                patternId="hero-panel-pattern"
              />

              {/* Bismillah */}
              <p
                lang="ar"
                dir="rtl"
                className="relative z-10 font-arabic text-[2.6rem] leading-[2.2] tracking-normal text-gold-500 sm:text-[2.9rem] md:text-[3rem]"
              >
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>

              {/* Caption */}
              <p className="relative z-10 mt-4 text-center font-sans text-sm text-ivory-50/50">
                In the name of Allah, the Most Gracious, the Most Merciful
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
