import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/shared/Reveal";

const WHY_BLOCKS = [
  {
    id: "paced",
    title: "Paced to the student",
    body: "There is no class to keep up with. The lesson moves as fast, or as slowly, as the student needs.",
  },
  {
    id: "correction",
    title: "Correction as it happens",
    body: "Recitation is heard and corrected in the moment, so small mistakes do not turn into habits.",
  },
  {
    id: "anywhere",
    title: "Learn from anywhere",
    body: "All you need is a phone, tablet or computer with an internet connection. No travel, no waiting rooms.",
  },
  {
    id: "try",
    title: "Try before you decide",
    body: "Three free days of lessons come first. Fees are discussed with you personally, after you have seen how we teach.",
  },
] as const;

export function WhyOneToOneSection() {
  return (
    <Section
      tone="ink"
      aria-labelledby="why-one-to-one-heading"
      className="py-16 md:py-24"
    >
      <Container>
        {/* Heading */}
        <Reveal>
          <span className="mb-3 inline-block font-sans text-xs font-bold tracking-[0.18em] uppercase text-gold-500 sm:text-sm">
            Why one-to-one
          </span>
          <h2
            id="why-one-to-one-heading"
            className="text-h2 max-w-xl font-serif font-semibold tracking-tight text-ivory-50"
          >
            Your teacher&apos;s full attention, every lesson.
          </h2>
        </Reveal>

        {/* 2×2 grid of text blocks */}
        <div className="mt-12 grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-10 lg:gap-x-14">
          {WHY_BLOCKS.map((block, i) => (
            <Reveal key={block.id} delay={0.07 * i}>
              <div className="border-t border-gold-500/40 pt-6">
                <h3 className="font-serif text-h3 font-semibold text-ivory-50">
                  {block.title}
                </h3>
                <p className="mt-3 max-w-[50ch] font-sans text-base leading-relaxed text-ivory-50/70">
                  {block.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
