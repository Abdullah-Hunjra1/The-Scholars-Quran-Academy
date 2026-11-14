import { type Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/shared/Reveal";
import { FounderSection } from "@/components/sections/home/FounderSection";

export const metadata: Metadata = buildMetadata({
  title: "About the Academy",
  description:
    "The Scholars Quran Academy offers live one-to-one online Quran and Arabic classes for children and adults worldwide, taught from Islamabad, Pakistan.",
  path: "/about",
});

const PRINCIPLES = [
  {
    num: "01",
    title: "One student, one teacher",
    body: "Every lesson is private. The teacher's attention stays on one student from start to finish.",
  },
  {
    num: "02",
    title: "Start from the student's level",
    body: "We listen first. Lessons begin where the student is today, not where a syllabus says they should be.",
  },
  {
    num: "03",
    title: "Recitation is heard and corrected",
    body: "Mistakes are corrected as they happen, so good habits form from the start.",
  },
  {
    num: "04",
    title: "Practice between lessons",
    body: "Progress comes from steady practice, so the teacher guides what to revise before the next lesson.",
  },
];

export default function AboutPage() {
  const waUrl = getWhatsAppUrl();

  return (
    <>
      {/* ── 1. Page Hero ── */}
      <PageHero
        tone="ink"
        eyebrow="About us"
        title="About The Scholars Quran Academy"
        description="An online academy for live one-to-one Quran and Arabic classes, based in Islamabad, Pakistan and teaching students worldwide."
      />

      {/* ── 2. What we do ── */}
      <Section
        tone="ivory"
        aria-labelledby="what-we-do-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <h2
                  id="what-we-do-heading"
                  className="text-h2 font-serif font-semibold tracking-tight text-ink-900"
                >
                  Quran and Arabic, taught one student at a time.
                </h2>
              </Reveal>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <Reveal delay={0.08}>
                <p className="font-sans text-base leading-relaxed text-muted sm:text-lead">
                  The Scholars Quran Academy is an online academy offering live
                  one-to-one lessons in Noorani Qaida, Quran reading with
                  Tajweed, Hifz, Basic Arabic and Tafseer. Our students are
                  children and adults, from complete beginners to those
                  returning to the Quran.
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="font-sans text-base leading-relaxed text-muted sm:text-lead">
                  We are based in Islamabad, Pakistan. Classes run online, so
                  students join from home wherever they live.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="pt-2">
                  <Button href="/courses" variant="link" showArrow>
                    See our courses
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── 3. How we teach (4 Principles) ── */}
      <Section
        tone="sand"
        aria-labelledby="how-we-teach-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <Reveal>
            <h2
              id="how-we-teach-heading"
              className="text-h2 font-serif font-semibold tracking-tight text-ink-900"
            >
              Four principles behind every lesson.
            </h2>
          </Reveal>

          <div className="mt-12 sm:mt-16">
            <ol className="divide-y divide-line" aria-label="Teaching principles">
              {PRINCIPLES.map((principle, index) => (
                <li key={principle.num}>
                  <Reveal delay={0.06 * index}>
                    <div className="grid grid-cols-1 gap-4 py-8 sm:py-10 md:grid-cols-12 md:gap-8">
                      <div className="md:col-span-3">
                        <span
                          aria-hidden="true"
                          className="font-serif text-3xl font-semibold text-gold-500 tabular-nums sm:text-4xl"
                        >
                          {principle.num}
                        </span>
                      </div>

                      <div className="md:col-span-9">
                        <h3 className="font-serif text-h3 font-semibold text-ink-900">
                          {principle.title}
                        </h3>
                        <p className="mt-2.5 max-w-[60ch] font-sans text-base leading-relaxed text-muted sm:text-lead">
                          {principle.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* ── 4. Teacher Section (reused FounderSection) ── */}
      <FounderSection
        ctaHref="/free-trial"
        ctaText="Book your free trial"
      />

      {/* ── 5. The Free Trial Section (ink-900) ── */}
      <Section
        tone="ink"
        aria-labelledby="about-trial-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <h2
                id="about-trial-heading"
                className="text-h2 font-serif font-semibold tracking-tight text-ivory-50"
              >
                See how we teach before you decide.
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-5 font-sans text-base leading-relaxed text-ivory-50/80 sm:text-lead">
                Every new student starts with a 3-day free trial. During it we
                have a short meeting to talk about the right course, schedule and
                fees. Then you decide whether to continue.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
          </div>
        </Container>
      </Section>

      {/* ── 6. Where we are (ivory-50) ── */}
      <Section
        tone="ivory"
        aria-labelledby="location-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <h2
                  id="location-heading"
                  className="text-h2 font-serif font-semibold tracking-tight text-ink-900"
                >
                  Based in Islamabad, teaching worldwide.
                </h2>
                <p className="mt-4 font-sans text-base leading-relaxed text-muted sm:text-lead">
                  Classes are online, so there is no need to travel.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <div className="rounded-card border border-line bg-white p-6 sm:p-8">
                  <ul className="space-y-4 font-sans text-base" aria-label="Academy contact details">
                    <li className="flex items-start gap-3.5">
                      <Phone className="mt-1 h-5 w-5 shrink-0 text-gold-700" />
                      <div>
                        <span className="block text-xs font-semibold tracking-wider uppercase text-muted">
                          WhatsApp
                        </span>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-ink-900 transition-colors hover:text-gold-700 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-gold-700 rounded-xs"
                        >
                          {siteConfig.contact.whatsapp.display}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <Mail className="mt-1 h-5 w-5 shrink-0 text-gold-700" />
                      <div>
                        <span className="block text-xs font-semibold tracking-wider uppercase text-muted">
                          Email
                        </span>
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="break-all font-medium text-ink-900 transition-colors hover:text-gold-700 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-gold-700 rounded-xs"
                        >
                          {siteConfig.contact.email}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-700" />
                      <div>
                        <span className="block text-xs font-semibold tracking-wider uppercase text-muted">
                          Location
                        </span>
                        <p className="font-medium text-ink-900">
                          H-10, Islamabad, Pakistan
                        </p>
                      </div>
                    </li>

                    {/* Show working hours only if confirmed (currently false) */}
                    {siteConfig.confirmations.workingHours && (
                      <li className="pt-2 text-sm text-muted">
                        {siteConfig.confirmations.workingHours}
                      </li>
                    )}
                  </ul>

                  <div className="mt-8 border-t border-line pt-6">
                    <Button href="/contact" variant="link" showArrow>
                      Contact us
                    </Button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
