import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError = false, rows = 4, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows}
        aria-invalid={hasError ? "true" : undefined}
        className={cn(
          "rounded-btn w-full min-h-[112px] border bg-white px-3.5 py-2.5 font-sans text-base text-text placeholder:text-muted/60 transition-colors resize-y",
          "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:ring-offset-1",
          "disabled:cursor-not-allowed disabled:opacity-60",
          hasError
            ? "border-error focus-visible:ring-error"
            : "border-line hover:border-gold-500/70",
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";
