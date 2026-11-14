import * as React from "react";
import { Container } from "@/components/ui/Container";
import { GeometricPattern } from "@/components/shared/GeometricPattern";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

export interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbs?: React.ReactNode;
  tone?: "ink" | "sand";
  actions?: React.ReactNode;
  className?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  tone = "ink",
  actions,
  className,
}: PageHeroProps) {
  const isDark = tone === "ink";

  return (
    <section
      aria-labelledby="page-hero-heading"
      className={cn(
        "relative overflow-hidden py-14 md:py-20",
        isDark ? "bg-ink-900 text-ivory-50" : "bg-ivory-100 text-text",
        className
      )}
    >
      {isDark && (
        <GeometricPattern
          className="text-gold-500/[0.05]"
          patternId="page-hero-pattern"
        />
      )}

      <Container className="relative z-10">
        {breadcrumbs && <div className="mb-6">{breadcrumbs}</div>}

        <div className="max-w-3xl">
          {eyebrow && (
            <Reveal duration={0.4}>
              <span
                className={cn(
                  "mb-3 inline-block font-sans text-xs font-bold tracking-[0.18em] uppercase sm:text-sm",
                  isDark ? "text-gold-500" : "text-gold-700"
                )}
              >
                {eyebrow}
              </span>
            </Reveal>
          )}

          <Reveal delay={0.06} duration={0.5}>
            <h1
              id="page-hero-heading"
              className={cn(
                "text-h1 font-serif font-semibold tracking-tight",
                isDark ? "text-ivory-50" : "text-ink-900"
              )}
            >
              {title}
            </h1>
          </Reveal>

          <Reveal delay={0.12} duration={0.5}>
            <p
              className={cn(
                "text-lead mt-4 font-sans leading-relaxed sm:mt-5",
                isDark ? "text-ivory-50/80" : "text-muted"
              )}
            >
              {description}
            </p>
          </Reveal>

          {actions && (
            <Reveal delay={0.18} duration={0.5}>
              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
                {actions}
              </div>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
