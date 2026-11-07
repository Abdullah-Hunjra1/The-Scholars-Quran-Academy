import * as React from "react";
import { cn } from "@/lib/utils";
import { GeometricPattern } from "@/components/shared/GeometricPattern";

export type SectionTone = "ivory" | "sand" | "ink";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  tone?: SectionTone;
  hasPattern?: boolean;
}

export function Section({
  tone = "ivory",
  hasPattern = false,
  className,
  children,
  ...props
}: SectionProps) {
  const toneClasses: Record<SectionTone, string> = {
    ivory: "bg-ivory-50 text-text",
    sand: "bg-ivory-100 text-text",
    ink: "bg-ink-900 text-ivory-50",
  };

  return (
    <section
      className={cn(
        "relative py-16 md:py-24 overflow-hidden",
        toneClasses[tone],
        className
      )}
      {...props}
    >
      {hasPattern && (
        <GeometricPattern
          className={cn(
            tone === "ink" ? "text-gold-500/[0.04]" : "text-gold-700/[0.03]"
          )}
        />
      )}
      {children}
    </section>
  );
}
