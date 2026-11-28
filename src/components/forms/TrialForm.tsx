"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import {
  COURSE_OPTIONS,
  TUTOR_PREFERENCE_OPTIONS,
  trialRequestSchema,
  type TrialRequestInput,
} from "@/lib/validators";
import {
  FormField,
  Input,
  Textarea,
  Select,
  Checkbox,
} from "@/components/ui/form";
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

const emptySubscribe = () => () => {};
const EMPTY_TIMEZONES: string[] = [];
let cachedTimeZones: string[] | null = null;

function getClientTimeZones(): string[] {
  if (cachedTimeZones !== null) return cachedTimeZones;
  try {
    const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const supported =
      typeof Intl.supportedValuesOf === "function"
        ? Intl.supportedValuesOf("timeZone")
        : null;
    if (supported && supported.length > 0) {
      cachedTimeZones =
        detected && !supported.includes(detected)
          ? [detected, ...supported]
          : supported;
      return cachedTimeZones;
    }
  } catch {
    // Fallback to plain text input when Intl API is unavailable
  }
  cachedTimeZones = EMPTY_TIMEZONES;
  return cachedTimeZones;
}

export function TrialForm() {
  const formId = React.useId();
  const successRef = React.useRef<HTMLDivElement>(null);
  const [status, setStatus] = React.useState<"idle" | "success" | "error">(
    "idle"
  );
  const timeZones = React.useSyncExternalStore(
    emptySubscribe,
    getClientTimeZones,
    () => EMPTY_TIMEZONES
  );

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    setFocus,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<TrialRequestInput>({
    resolver: zodResolver(trialRequestSchema),
    defaultValues: {
      parentName: "",
      studentName: "",
      email: "",
      whatsapp: "",
      country: "",
      timeZone: "",
      preferredTimes: "",
      notes: "",
      consent: false,
      company: "",
    },
  });

  React.useEffect(() => {
    try {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (detected && !getValues("timeZone")) {
        setValue("timeZone", detected, { shouldValidate: false });
      }
    } catch {
      // Ignore if Intl API is unavailable
    }
  }, [getValues, setValue]);

  React.useEffect(() => {
    if (status === "success") {
      successRef.current?.focus();
    }
  }, [status]);

  const waUrl = getWhatsAppUrl();

  async function onSubmit(data: TrialRequestInput) {
    setStatus("idle");
    try {
      const response = await fetch("/api/trial", {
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
            keyof TrialRequestInput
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
              Thank you, your request is in.
            </h3>
            <p className="mt-2 font-sans text-base leading-relaxed text-text">
              We will reply on WhatsApp or email to arrange your free trial.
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

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id={`${formId}-parentName`}
          label="Your name (parent or adult)"
          error={errors.parentName?.message}
          required
        >
          <Input
            id={`${formId}-parentName`}
            type="text"
            autoComplete="name"
            hasError={Boolean(errors.parentName)}
            aria-describedby={getDescribedBy(
              `${formId}-parentName`,
              false,
              Boolean(errors.parentName)
            )}
            {...register("parentName")}
          />
        </FormField>

        <FormField
          id={`${formId}-studentName`}
          label="Student's name"
          error={errors.studentName?.message}
          required
        >
          <Input
            id={`${formId}-studentName`}
            type="text"
            autoComplete="off"
            hasError={Boolean(errors.studentName)}
            aria-describedby={getDescribedBy(
              `${formId}-studentName`,
              false,
              Boolean(errors.studentName)
            )}
            {...register("studentName")}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id={`${formId}-studentAge`}
          label="Student's age"
          error={errors.studentAge?.message}
          required
        >
          <Input
            id={`${formId}-studentAge`}
            type="number"
            inputMode="numeric"
            min={3}
            max={99}
            hasError={Boolean(errors.studentAge)}
            aria-describedby={getDescribedBy(
              `${formId}-studentAge`,
              false,
              Boolean(errors.studentAge)
            )}
            {...register("studentAge", {
              setValueAs: (value: string) =>
                value === "" ? undefined : Number(value),
            })}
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
      </div>

      <FormField
        id={`${formId}-whatsapp`}
        label="WhatsApp number"
        hint="Include your country code, for example +44 7700 900123"
        error={errors.whatsapp?.message}
        required
      >
        <Input
          id={`${formId}-whatsapp`}
          type="tel"
          autoComplete="tel"
          hasError={Boolean(errors.whatsapp)}
          aria-describedby={getDescribedBy(
            `${formId}-whatsapp`,
            true,
            Boolean(errors.whatsapp)
          )}
          {...register("whatsapp")}
        />
      </FormField>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id={`${formId}-country`}
          label="Country"
          error={errors.country?.message}
          required
        >
          <Input
            id={`${formId}-country`}
            type="text"
            autoComplete="country-name"
            hasError={Boolean(errors.country)}
            aria-describedby={getDescribedBy(
              `${formId}-country`,
              false,
              Boolean(errors.country)
            )}
            {...register("country")}
          />
        </FormField>

        <FormField
          id={`${formId}-timeZone`}
          label="Time zone"
          error={errors.timeZone?.message}
          required
        >
          {timeZones.length > 0 ? (
            <Select
              id={`${formId}-timeZone`}
              hasError={Boolean(errors.timeZone)}
              aria-describedby={getDescribedBy(
                `${formId}-timeZone`,
                false,
                Boolean(errors.timeZone)
              )}
              {...register("timeZone")}
            >
              <option value="" disabled>
                Select your time zone
              </option>
              {timeZones.map((tz) => (
                <option key={tz} value={tz}>
                  {tz.replace(/_/g, " ")}
                </option>
              ))}
            </Select>
          ) : (
            <Input
              id={`${formId}-timeZone`}
              type="text"
              placeholder="For example: Europe/London"
              hasError={Boolean(errors.timeZone)}
              aria-describedby={getDescribedBy(
                `${formId}-timeZone`,
                false,
                Boolean(errors.timeZone)
              )}
              {...register("timeZone")}
            />
          )}
        </FormField>
      </div>

      <FormField
        id={`${formId}-course`}
        label="Course"
        error={errors.course?.message}
        required
      >
        <Select
          id={`${formId}-course`}
          defaultValue=""
          hasError={Boolean(errors.course)}
          aria-describedby={getDescribedBy(
            `${formId}-course`,
            false,
            Boolean(errors.course)
          )}
          {...register("course")}
        >
          <option value="" disabled>
            Select a course
          </option>
          {COURSE_OPTIONS.map((courseTitle) => (
            <option key={courseTitle} value={courseTitle}>
              {courseTitle}
            </option>
          ))}
        </Select>
      </FormField>

      {siteConfig.confirmations.maleAndFemaleTutors && (
        <FormField
          id={`${formId}-tutorPreference`}
          label="Tutor preference"
          error={errors.tutorPreference?.message}
        >
          <Select
            id={`${formId}-tutorPreference`}
            hasError={Boolean(errors.tutorPreference)}
            aria-describedby={getDescribedBy(
              `${formId}-tutorPreference`,
              false,
              Boolean(errors.tutorPreference)
            )}
            {...register("tutorPreference")}
          >
            {TUTOR_PREFERENCE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </FormField>
      )}

      <FormField
        id={`${formId}-preferredTimes`}
        label="Preferred days and times"
        hint="For example: weekdays after 6 pm"
        error={errors.preferredTimes?.message}
        required
      >
        <Input
          id={`${formId}-preferredTimes`}
          type="text"
          hasError={Boolean(errors.preferredTimes)}
          aria-describedby={getDescribedBy(
            `${formId}-preferredTimes`,
            true,
            Boolean(errors.preferredTimes)
          )}
          {...register("preferredTimes")}
        />
      </FormField>

      <FormField
        id={`${formId}-notes`}
        label="Anything else we should know"
        hint="For example, what the student can read today"
        error={errors.notes?.message}
      >
        <Textarea
          id={`${formId}-notes`}
          rows={3}
          hasError={Boolean(errors.notes)}
          aria-describedby={getDescribedBy(
            `${formId}-notes`,
            true,
            Boolean(errors.notes)
          )}
          {...register("notes")}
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
            "Request my free trial"
          )}
        </Button>

        <p className="font-sans text-sm text-muted">
          We will use these details only to reply to your request.
        </p>
      </div>
    </form>
  );
}
