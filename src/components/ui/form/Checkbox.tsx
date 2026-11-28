import * as React from "react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ id, label, error, className, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
      <div className={cn("space-y-1.5", className)}>
        <div className="flex items-start gap-3">
          <div className="flex min-h-[44px] min-w-[44px] -ml-2.5 -mt-2 items-center justify-center shrink-0">
            <input
              ref={ref}
              id={inputId}
              type="checkbox"
              aria-invalid={error ? "true" : undefined}
              aria-describedby={error ? `${inputId}-error` : undefined}
              className={cn(
                "h-5 w-5 rounded-[4px] border bg-white accent-gold-700 cursor-pointer",
                "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:ring-offset-2",
                error ? "border-error" : "border-line"
              )}
              {...props}
            />
          </div>
          <label
            htmlFor={inputId}
            className="font-sans text-sm leading-relaxed text-text cursor-pointer pt-0.5"
          >
            {label}
          </label>
        </div>

        {error && (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="font-sans text-sm font-medium text-error"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
