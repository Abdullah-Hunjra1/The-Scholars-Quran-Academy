"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/shared/Reveal";
import { stepsData } from "@/data/steps";

export function HowItWorksSection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const lineInView = useInView(lineRef, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      tone="ivory"
      aria-labelledby="how-it-works-heading"
      className="py-16 md:py-24"
    >
      <Container>
        {/* Heading */}
        <Reveal>
          <span className="mb-3 inline-block font-sans text-xs font-bold tracking-[0.18em] uppercase text-gold-700 sm:text-sm">
            How it works
          </span>
          <h2
            id="how-it-works-heading"
            className="text-h2 max-w-xl font-serif font-semibold tracking-tight text-ink-900"
          >
            From first message to first lesson.
          </h2>
        </Reveal>

        {/* Steps grid */}
        <div className="relative mt-14">
          {/* Connecting gold line — desktop only */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-7 left-0 hidden h-px w-full overflow-hidden md:block"
          >
            <motion.span
              className="block h-full w-full origin-left bg-gold-500/40"
              initial={{ scaleX: 0 }}
              animate={lineInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
              }
            />
          </div>

          {/* Mobile: vertical gold line */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-7 w-px bg-gold-500/30 md:hidden"
          />

          <ol className="relative grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
            {stepsData.map((step, i) => (
              <Reveal key={step.id} delay={0.08 * i}>
                <li className="flex gap-5 md:flex-col md:gap-4">
                  {/* Numeral */}
                  <span
                    aria-hidden="true"
                    className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line bg-ivory-50 font-serif text-lg font-semibold text-gold-500 md:h-auto md:w-auto md:rounded-none md:border-none md:bg-transparent md:text-4xl"
                  >
                    {step.number}
                  </span>
                  <div className="pt-1 md:pt-0">
                    <h3 className="font-serif text-h3 font-semibold text-ink-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-muted md:text-base">
                      {step.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* CTA */}
        <Reveal delay={0.3}>
          <div className="mt-14">
            <Button href="/free-trial" variant="primary" size="lg">
              Start with step one
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
