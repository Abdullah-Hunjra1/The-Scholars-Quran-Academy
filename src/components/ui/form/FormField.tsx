import * as React from "react";
import { cn } from "@/lib/utils";

export interface FormFieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function FormField({
  id,
  label,
  hint,
  error,
  required,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label
        htmlFor={id}
        className="block font-sans text-sm font-medium text-ink-900"
      >
        {label}
        {required && (
          <span className="ml-1 text-gold-700" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {hint && (
        <p id={`${id}-hint`} className="font-sans text-sm text-muted">
          {hint}
        </p>
      )}

      {children}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="font-sans text-sm font-medium text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}
