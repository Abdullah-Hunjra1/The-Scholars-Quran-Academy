"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2 } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import {
  contactRequestSchema,
  type ContactRequestInput,
} from "@/lib/validators";
import { FormField, Input, Textarea, Checkbox } from "@/components/ui/form";
import { Button } from "@/components/ui/Button";

function getDescribedBy(
  id: string,
  hasHint: boolean,
  hasError: boolean
): string | undefined {
  const ids = [
    hasHint ? `${id}-hint` : null,
    hasError ? `${id}-error` : null,
  ].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

export function ContactForm() {
  const formId = React.useId();
  const successRef = React.useRef<HTMLDivElement>(null);
  const [status, setStatus] = React.useState<"idle" | "success" | "error">(
    "idle"
  );

  const {
    register,
    handleSubmit,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<ContactRequestInput>({
    resolver: zodResolver(contactRequestSchema),
    defaultValues: {
      name: "",
      email: "",
      whatsapp: "",
      message: "",
      consent: false,
      company: "",
    },
  });

  React.useEffect(() => {
    if (status === "success") {
      successRef.current?.focus();
    }
  }, [status]);

  const waUrl = getWhatsAppUrl();

  async function onSubmit(data: ContactRequestInput) {
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
        return;
      }

      if (response.status === 400) {
        const payload = (await response.json().catch(() => null)) as {
          errors?: Record<string, string[]>;
        } | null;
        if (payload?.errors) {
          const keys = Object.keys(payload.errors) as Array<
            keyof ContactRequestInput
          >;
          keys.forEach((field) => {
            const msg = payload.errors?.[field]?.[0];
            if (msg) {
              setError(field, { message: msg });
            }
          });
          if (keys[0]) {
            setFocus(keys[0]);
          }
          return;
        }
      }

      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="rounded-btn border border-success/30 bg-ivory-50 p-6 focus:outline-hidden sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-success"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-serif text-h3 font-semibold text-ink-900">
              Thank you, your message is sent.
            </h3>
            <p className="mt-2 font-sans text-base leading-relaxed text-text">
              We will reply as soon as we can.
            </p>
            <div className="mt-6">
              <Button href={waUrl} external variant="gold" size="md">
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative space-y-5"
    >
      {/* Honeypot field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor={`${formId}-company`}>Company</label>
        <input
          id={`${formId}-company`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>

      <FormField
        id={`${formId}-name`}
        label="Your name"
        error={errors.name?.message}
        required
      >
        <Input
          id={`${formId}-name`}
          type="text"
          autoComplete="name"
          hasError={Boolean(errors.name)}
          aria-describedby={getDescribedBy(
            `${formId}-name`,
            false,
            Boolean(errors.name)
          )}
          {...register("name")}
        />
      </FormField>

      <FormField
        id={`${formId}-email`}
        label="Email"
        error={errors.email?.message}
        required
      >
        <Input
          id={`${formId}-email`}
          type="email"
          autoComplete="email"
          hasError={Boolean(errors.email)}
          aria-describedby={getDescribedBy(
            `${formId}-email`,
            false,
            Boolean(errors.email)
          )}
          {...register("email")}
        />
      </FormField>

      <FormField
        id={`${formId}-whatsapp`}
        label="WhatsApp number (optional)"
        error={errors.whatsapp?.message}
      >
        <Input
          id={`${formId}-whatsapp`}
          type="tel"
          autoComplete="tel"
          hasError={Boolean(errors.whatsapp)}
          aria-describedby={getDescribedBy(
            `${formId}-whatsapp`,
            false,
            Boolean(errors.whatsapp)
          )}
          {...register("whatsapp")}
        />
      </FormField>

      <FormField
        id={`${formId}-message`}
        label="Message"
        error={errors.message?.message}
        required
      >
        <Textarea
          id={`${formId}-message`}
          rows={5}
          hasError={Boolean(errors.message)}
          aria-describedby={getDescribedBy(
            `${formId}-message`,
            false,
            Boolean(errors.message)
          )}
          {...register("message")}
        />
      </FormField>

      <Checkbox
        id={`${formId}-consent`}
        error={errors.consent?.message}
        label={
          <>
            I agree that The Scholars Quran Academy may contact me about this
            request.{" "}
            <Link
              href="/privacy-policy"
              className="text-gold-700 underline underline-offset-4 hover:text-ink-900"
            >
              Privacy Policy
            </Link>
          </>
        }
        {...register("consent")}
      />

      {status === "error" && (
        <div
          role="alert"
          className="rounded-btn border border-error/30 bg-error/5 p-4 font-sans text-sm text-error"
        >
          Something went wrong. Please try again, or{" "}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-4"
          >
            message us on WhatsApp
          </a>
          .
        </div>
      )}

      <div className="space-y-3 pt-1">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full justify-center"
        >
          {isSubmitting ? (
            <>
              <Loader2
                className="h-4 w-4 animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
              <span>Sending...</span>
            </>
          ) : (
            "Send message"
          )}
        </Button>

        <p className="font-sans text-sm text-muted">
          We will use these details only to reply to your request.
        </p>
      </div>
    </form>
  );
}
