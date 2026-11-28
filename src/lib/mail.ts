import { Resend } from "resend";

export interface SendPlainTextEmailInput {
  subject: string;
  text: string;
  replyTo: string;
}

export type SendEmailResult =
  | { ok: true; skipped?: boolean }
  | { ok: false; error: string };

const DEFAULT_MAIL_FROM =
  "The Scholars Quran Academy <onboarding@resend.dev>";

export async function sendPlainTextEmail(
  input: SendPlainTextEmailInput
): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const mailFrom = process.env.MAIL_FROM || DEFAULT_MAIL_FROM;
  const mailTo = process.env.MAIL_TO;
  const isProduction = process.env.NODE_ENV === "production";

  if (!apiKey) {
    if (!isProduction) {
      console.info(
        "[mail] RESEND_API_KEY is not set; skipping email send in development."
      );
      return { ok: true, skipped: true };
    }
    console.error("[mail] RESEND_API_KEY is missing in production.");
    return { ok: false, error: "Email delivery is currently unavailable." };
  }

  if (!mailTo) {
    if (!isProduction) {
      console.info(
        "[mail] MAIL_TO is not set; skipping email send in development."
      );
      return { ok: true, skipped: true };
    }
    console.error("[mail] MAIL_TO is missing in production.");
    return { ok: false, error: "Email delivery is currently unavailable." };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: mailFrom,
      to: mailTo,
      replyTo: input.replyTo,
      subject: input.subject,
      text: input.text,
    });

    if (error) {
      console.error("[mail] Resend rejected the email send request.");
      return { ok: false, error: "Unable to send email." };
    }

    return { ok: true };
  } catch {
    console.error("[mail] Unexpected failure while sending email.");
    return { ok: false, error: "Unable to send email." };
  }
}
