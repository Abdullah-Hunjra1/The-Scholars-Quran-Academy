"use client";

import * as React from "react";
import * as RadixAccordion from "@radix-ui/react-accordion";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------------------
 * Accordion root – single-open by default
 * --------------------------------------------------------------------------- */
export interface AccordionProps {
  items: { id: string; question: string; answer: string }[];
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  return (
    <RadixAccordion.Root
      type="single"
      collapsible
      className={cn("divide-y divide-line", className)}
    >
      {items.map((item) => (
        <AccordionItem key={item.id} item={item} />
      ))}
    </RadixAccordion.Root>
  );
}

/* ---------------------------------------------------------------------------
 * Single item
 * --------------------------------------------------------------------------- */
function AccordionItem({
  item,
}: {
  item: { id: string; question: string; answer: string };
}) {
  return (
    <RadixAccordion.Item value={item.id} className="group py-1">
      <RadixAccordion.Header>
        <RadixAccordion.Trigger
          className={cn(
            "flex w-full items-center justify-between gap-4 py-4 text-left",
            "font-serif text-h3 font-semibold text-ink-900",
            "transition-colors duration-200 hover:text-gold-700",
            "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-gold-700 rounded-sm",
            "[&[data-state=open]]:text-gold-700"
          )}
        >
          <span>{item.question}</span>
          {/* Plus / minus icon — rotates via CSS; respects reduced-motion */}
          <span
            aria-hidden="true"
            className={cn(
              "relative ml-auto flex h-5 w-5 shrink-0 items-center justify-center",
              "text-gold-500"
            )}
          >
            {/* horizontal bar (always visible) */}
            <span className="absolute h-px w-4 bg-current" />
            {/* vertical bar (hides when open via rotate) */}
            <span
              className={cn(
                "absolute h-4 w-px bg-current",
                "transition-transform duration-300 motion-reduce:transition-none",
                "group-data-[state=open]:rotate-90 group-data-[state=open]:opacity-0"
              )}
            />
          </span>
        </RadixAccordion.Trigger>
      </RadixAccordion.Header>

      {/*
       * Height animation uses the CSS custom property injected by Radix.
       * The transition is suppressed by prefers-reduced-motion via globals.css.
       */}
      <RadixAccordion.Content
        className={cn(
          "overflow-hidden",
          "data-[state=open]:[animation:accordion-open_300ms_ease-out]",
          "data-[state=closed]:[animation:accordion-close_300ms_ease-out]",
          "motion-reduce:data-[state=open]:animate-none",
          "motion-reduce:data-[state=closed]:animate-none"
        )}
      >
        <p className="pb-5 pt-1 font-sans text-base leading-relaxed text-muted">
          {item.answer}
        </p>
      </RadixAccordion.Content>
    </RadixAccordion.Item>
  );
}
