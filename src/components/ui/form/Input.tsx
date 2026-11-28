import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, hasError = false, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        aria-invalid={hasError ? "true" : undefined}
        className={cn(
          "rounded-btn w-full min-h-[44px] border bg-white px-3.5 py-2.5 font-sans text-base text-text placeholder:text-muted/60 transition-colors",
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

Input.displayName = "Input";
