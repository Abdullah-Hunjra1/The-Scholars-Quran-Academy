import { cn } from "@/lib/utils";

export function SkipLink() {
  return (
    <a
      href="#content"
      className={cn(
        "sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]",
        "px-4 py-2.5 bg-ink-900 text-ivory-50 rounded-btn text-sm font-semibold shadow-lg",
        "outline-none ring-2 ring-gold-700"
      )}
    >
      Skip to main content
    </a>
  );
}
