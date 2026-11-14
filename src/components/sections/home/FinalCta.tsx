import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { GeometricPattern } from "@/components/shared/GeometricPattern";
import { Reveal } from "@/components/shared/Reveal";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function FinalCta() {
  const waUrl = getWhatsAppUrl();

  return (
    <Section
      tone="ink"
      aria-labelledby="final-cta-heading"
      className="py-20 md:py-28"
    >
      <GeometricPattern
        className="text-gold-500/[0.05]"
        patternId="final-cta-pattern"
      />

      <Container className="relative z-10 text-center">
        <Reveal>
          <h2
            id="final-cta-heading"
            className="text-h2 mx-auto max-w-xl font-serif font-semibold tracking-tight text-ivory-50"
          >
            Start with a free trial.
          </h2>
        </Reveal>

        <Reveal delay={0.07}>
          <p className="mx-auto mt-5 max-w-[52ch] font-sans text-base leading-relaxed text-ivory-50/70">
            Tell us who will be learning and when you are free. We will reply on
            WhatsApp or email to arrange your 3-day trial.
          </p>
        </Reveal>

        <Reveal delay={0.14}>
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
      </Container>
    </Section>
  );
}
