import { NextResponse } from "next/server";
import { trialRequestSchema } from "@/lib/validators";
import { sendPlainTextEmail } from "@/lib/mail";

function hasHoneypotValue(body: unknown): boolean {
  if (typeof body !== "object" || body === null || !("company" in body)) {
    return false;
  }
  const company = (body as { company?: unknown }).company;
  return typeof company === "string" && company.trim().length > 0;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  if (hasHoneypotValue(body)) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const parsed = trialRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const lines = [
    `Parent / adult name: ${data.parentName}`,
    `Student's name: ${data.studentName}`,
    `Student's age: ${data.studentAge}`,
    `Email: ${data.email}`,
    `WhatsApp number: ${data.whatsapp}`,
    `Country: ${data.country}`,
    `Time zone: ${data.timeZone}`,
    `Course: ${data.course}`,
    `Preferred days and times: ${data.preferredTimes}`,
    ...(data.tutorPreference
      ? [`Tutor preference: ${data.tutorPreference}`]
      : []),
    `Notes: ${data.notes && data.notes.length > 0 ? data.notes : "None"}`,
    `Consent given: Yes`,
  ];

  const result = await sendPlainTextEmail({
    subject: `New free trial request: ${data.studentName} (${data.course})`,
    text: lines.join("\n"),
    replyTo: data.email,
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Something went wrong while sending your request. Please try again, or message us on WhatsApp.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
