import { type Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { stepsData } from "@/data/steps";
import { faqsData } from "@/data/faqs";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/shared/Reveal";

export const metadata: Metadata = buildMetadata({
  title: "Book a 3-Day Free Trial",
  description:
    "Book a free 3-day trial of one-to-one online Quran classes for children and adults. Message us on WhatsApp or email to arrange your first lesson.",
  path: "/free-trial",
});

const PREFILLED_MESSAGE = `Assalamu Alaikum, I would like to book a free trial.

Student name:
Age:
Country / time zone:
Course (or not sure):
Preferred days and times:`;

const MESSAGE_CHECKLIST = [
  "The student's name and age",
  "Your country and time zone",
  "Which course interests you, or that you are not sure",
  "What the student can read today, if you know",
  "Your preferred days and times",
];

export default function FreeTrialPage() {
  const waUrl = getWhatsAppUrl(PREFILLED_MESSAGE);
  const mailtoUrl = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    "Free trial request"
  )}&body=${encodeURIComponent(PREFILLED_MESSAGE)}`;

  const trialFaqs = faqsData.filter((f) => f.showOnTrialPage);

  return (
    <>
      {/* ── 1. Page Hero ── */}
      <PageHero
        tone="ink"
        eyebrow="Free trial"
        title="Book your free 3-day trial"
        description="Try live one-to-one lessons for three days at no cost. See how we teach, meet your tutor, then decide."
      />

      {/* ── 2. Steps & Booking Panel Section ── */}
      <Section
        tone="ivory"
        aria-labelledby="trial-guide-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <h2 id="trial-guide-heading" className="sr-only">
            Free Trial Information and Booking
          </h2>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* ── Left Column: What to expect & What to tell us ── */}
            <div className="space-y-12 lg:col-span-7 sm:space-y-16">
              {/* What to expect */}
              <div>
                <Reveal>
                  <h2 className="font-serif text-h2 font-semibold tracking-tight text-ink-900">
                    What to expect
                  </h2>
                </Reveal>

                <ol className="mt-8 space-y-8" aria-label="Trial steps">
                  {stepsData.map((step, index) => (
                    <li key={step.id}>
                      <Reveal delay={0.05 * index}>
                        <div className="flex items-start gap-5">
                          <span
                            aria-hidden="true"
                            className="font-serif text-2xl font-semibold text-gold-500 tabular-nums sm:text-3xl"
                          >
                            {step.number}
                          </span>
                          <div className="pt-0.5">
                            <h3 className="font-serif text-h3 font-semibold text-ink-900">
                              {step.title}
                            </h3>
                            <p className="mt-2 max-w-[55ch] font-sans text-base leading-relaxed text-muted">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>

              {/* What to tell us in your first message */}
              <div>
                <Reveal>
                  <h2 className="font-serif text-h2 font-semibold tracking-tight text-ink-900">
                    What to tell us in your first message
                  </h2>
                </Reveal>

                <Reveal delay={0.08}>
                  <ul className="mt-6 space-y-3 font-sans text-base text-text">
                    {MESSAGE_CHECKLIST.map((item) => (
                      <li key={item} className="flex items-start gap-3.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold-500"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>

            {/* ── Right Column: Booking Panel (sticky on desktop) ── */}
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="rounded-card border border-gold-500/30 bg-ink-900 p-6 text-ivory-50 shadow-md lg:sticky lg:top-28 sm:p-8">
                  <div className="border-b border-gold-500/20 pb-5">
                    <span className="font-sans text-xs font-bold tracking-[0.18em] uppercase text-gold-500">
                      Direct Booking
                    </span>
                    <h2 className="mt-2 font-serif text-h2 font-semibold tracking-tight text-ivory-50">
                      Book on WhatsApp
                    </h2>
                    <p className="mt-3 font-sans text-base leading-relaxed text-ivory-50/80">
                      The quickest way to start. We will reply with suitable
                      times.
                    </p>
                  </div>

                  <div className="pt-6">
                    <Button
                      href={waUrl}
                      external
                      variant="gold"
                      size="lg"
                      className="w-full justify-center text-center font-semibold"
                    >
                      Message us on WhatsApp
                    </Button>

                    <div className="relative my-6 flex items-center justify-center">
                      <div
                        className="w-full border-t border-ivory-50/15"
                        aria-hidden="true"
                      />
                      <span className="bg-ink-900 px-3 font-sans text-xs uppercase tracking-wider text-ivory-50/50">
                        or
                      </span>
                    </div>

                    <div className="text-center">
                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center gap-1.5 font-sans text-[15px] font-medium text-ivory-50 underline underline-offset-4 transition-colors hover:text-gold-500 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-gold-500 rounded-xs"
                      >
                        Email us
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── 3. Common questions Section (ivory-100) ── */}
      <Section
        tone="sand"
        aria-labelledby="trial-faq-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <Reveal>
            <h2
              id="trial-faq-heading"
              className="text-h2 font-serif font-semibold tracking-tight text-ink-900"
            >
              Common questions.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-10 max-w-3xl">
              <Accordion items={trialFaqs} />
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8">
              <Button href="/faq" variant="link" showArrow>
                See all questions
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
