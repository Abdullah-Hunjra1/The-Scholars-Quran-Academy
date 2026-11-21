import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { GeometricPattern } from "@/components/shared/GeometricPattern";
import { Reveal } from "@/components/shared/Reveal";
import { siteConfig } from "@/config/site";

export interface FounderSectionProps {
  ctaHref?: string;
  ctaText?: string;
}

export function FounderSection({
  ctaHref = "/about",
  ctaText = "More about the academy",
}: FounderSectionProps = {}) {
  const { founder, confirmations } = siteConfig;

  const hasPhoto = Boolean(founder.photo);
  const showQualification =
    "founderQualifications" in confirmations &&
    (confirmations as Record<string, unknown>).founderQualifications === true &&
    "qualification" in founder &&
    Boolean((founder as Record<string, unknown>).qualification);

  const qualification = showQualification
    ? (founder as Record<string, unknown>).qualification as string
    : null;

  return (
    <Section
      tone="ivory"
      aria-labelledby="founder-heading"
      className="py-16 md:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1fr_1.4fr] lg:gap-16">
          {/* ── Portrait panel ── */}
          <Reveal direction="right">
            <div className="mx-auto w-full max-w-xs md:mx-0">
              {hasPhoto ? (
                /* Gold hairline frame */
                <div className="relative overflow-hidden rounded-card border border-gold-500/40 shadow-sm">
                  <Image
                    src={founder.photo!}
                    alt="Hafiz Okasha Saif, founder of The Scholars Quran Academy"
                    width={400}
                    height={480}
                    className="w-full object-cover object-top"
                    sizes="(max-width: 768px) 90vw, 320px"
                    priority
                  />
                </div>
              ) : (
                /* Placeholder panel – no text, no fake face */
                <div className="relative flex aspect-[5/6] items-center justify-center overflow-hidden rounded-card border border-line bg-ivory-100">
                  <GeometricPattern
                    className="text-gold-500/[0.12]"
                    patternId="founder-pattern"
                  />
                  {/* Single gold star mark */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 48 48"
                    className="relative z-10 h-12 w-12 text-gold-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    {/* 8-pointed star */}
                    <polygon points="24,4 27,19 40,12 31,24 44,27 29,27 36,40 24,33 12,40 19,27 4,27 17,24 8,12 21,19" />
                  </svg>
                </div>
              )}
            </div>
          </Reveal>

          {/* ── Text ── */}
          <div>
            <Reveal>
              <span className="mb-3 inline-block font-sans text-xs font-bold tracking-[0.18em] uppercase text-gold-700 sm:text-sm">
                Your teacher
              </span>
              <h2
                id="founder-heading"
                className="text-h2 font-serif font-semibold tracking-tight text-ink-900"
              >
                Meet {founder.name}
              </h2>
              {qualification && (
                <p className="mt-1.5 font-sans text-sm font-medium text-gold-700">
                  {qualification}
                </p>
              )}
              <p className="mt-5 max-w-[55ch] font-sans text-base leading-relaxed text-muted">
                {founder.bio}
              </p>
              <div className="mt-8">
                <Button href={ctaHref} variant="link" showArrow>
                  {ctaText}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
