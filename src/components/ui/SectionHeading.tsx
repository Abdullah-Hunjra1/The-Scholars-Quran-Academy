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
        "mb-10 flex max-w-3xl flex-col md:mb-14",
        alignmentClasses[align],
        className
      )}
      {...props}
    >
      {eyebrow && (
        <span
          className={cn(
            "mb-2.5 font-sans text-xs font-bold tracking-[0.18em] uppercase sm:text-sm",
            isDark ? "text-gold-500" : "text-gold-700"
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "text-h2 font-serif font-semibold tracking-tight",
          isDark ? "text-ivory-50" : "text-ink-900"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-lead mt-3 max-w-[65ch] font-sans leading-relaxed sm:mt-4",
            isDark ? "text-ivory-100/80" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
