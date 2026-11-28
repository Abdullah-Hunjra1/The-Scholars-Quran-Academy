import { z } from "zod";
import { coursesData } from "@/data/courses";
import { siteConfig } from "@/config/site";

export const COURSE_OPTIONS = [
  ...coursesData.map((course) => course.title),
  "Not sure yet",
] as const;

export const TUTOR_PREFERENCE_OPTIONS = [
  "No preference",
  "Male tutor",
  "Female tutor",
] as const;

function isValidWhatsappNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!/^[+]?[\d\s-]+$/.test(trimmed)) {
    return false;
  }
  const digits = trimmed.replace(/[\s+-]/g, "");
  return digits.length >= 7 && digits.length <= 16;
}

const requiredWhatsappSchema = z
  .string()
  .trim()
  .min(1, "Please enter your WhatsApp number")
  .refine(
    isValidWhatsappNumber,
    "Please enter a valid WhatsApp number (7 to 16 digits)"
  );

const optionalWhatsappSchema = z
  .string()
  .trim()
  .optional()
  .refine(
    (value) => !value || isValidWhatsappNumber(value),
    "Please enter a valid WhatsApp number (7 to 16 digits)"
  );

const emailSchema = z
  .string()
  .trim()
  .min(1, "Please enter your email address")
  .max(120, "Email address must be 120 characters or less")
  .email("Please enter a valid email address");

const consentSchema = z.boolean().refine((value) => value === true, {
  message: "Please agree before submitting",
});

export const trialRequestSchema = z.object({
  parentName: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters)")
    .max(80, "Name must be 80 characters or less"),
  studentName: z
    .string()
    .trim()
    .min(2, "Please enter the student's name (at least 2 characters)")
    .max(80, "Student's name must be 80 characters or less"),
  studentAge: z
    .number({ message: "Please enter the student's age" })
    .int("Please enter a whole number for age")
    .min(3, "Age must be between 3 and 99")
    .max(99, "Age must be between 3 and 99"),
  email: emailSchema,
  whatsapp: requiredWhatsappSchema,
  country: z
    .string()
    .trim()
    .min(2, "Please enter your country")
    .max(60, "Country must be 60 characters or less"),
  timeZone: z
    .string()
    .trim()
    .min(2, "Please select or enter your time zone")
    .max(60, "Time zone must be 60 characters or less"),
  course: z.enum(COURSE_OPTIONS, {
    message: "Please select a course",
  }),
  preferredTimes: z
    .string()
    .trim()
    .min(3, "Please share your preferred days and times")
    .max(300, "Preferred times must be 300 characters or less"),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes must be 1000 characters or less")
    .optional(),
  tutorPreference: z
    .enum(TUTOR_PREFERENCE_OPTIONS)
    .optional()
    .refine(
      (value) =>
        siteConfig.confirmations.maleAndFemaleTutors || value === undefined,
      {
        message: "Tutor preference is not currently enabled",
      }
    ),
  consent: consentSchema,
  company: z.string().max(0, "Invalid submission").optional(),
});

export type TrialRequestInput = z.infer<typeof trialRequestSchema>;

export const contactRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters)")
    .max(80, "Name must be 80 characters or less"),
  email: emailSchema,
  whatsapp: optionalWhatsappSchema,
  message: z
    .string()
    .trim()
    .min(10, "Please enter a message (at least 10 characters)")
    .max(2000, "Message must be 2000 characters or less"),
  consent: consentSchema,
  company: z.string().max(0, "Invalid submission").optional(),
});

export type ContactRequestInput = z.infer<typeof contactRequestSchema>;
