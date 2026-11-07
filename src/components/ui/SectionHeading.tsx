import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  isDark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  isDark = false,
  className,
  ...props
}: SectionHeadingProps) {
  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  return (
    <div
      className={cn(
        "flex flex-col max-w-3xl mb-10 md:mb-14",
        alignmentClasses[align],
        className
      )}
      {...props}
    >
      {eyebrow && (
        <span
          className={cn(
            "text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.18em] mb-2.5",
            isDark ? "text-gold-500" : "text-gold-700"
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-serif text-h2 font-semibold tracking-tight",
          isDark ? "text-ivory-50" : "text-ink-900"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 sm:mt-4 text-lead leading-relaxed font-sans max-w-[65ch]",
            isDark ? "text-ivory-100/80" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
