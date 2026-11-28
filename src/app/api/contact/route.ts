import { NextResponse } from "next/server";
import { contactRequestSchema } from "@/lib/validators";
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

  const parsed = contactRequestSchema.safeParse(body);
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
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `WhatsApp number: ${data.whatsapp && data.whatsapp.length > 0 ? data.whatsapp : "Not provided"}`,
    `Consent given: Yes`,
    "",
    "Message:",
    data.message,
  ];

  const result = await sendPlainTextEmail({
    subject: `New website message from ${data.name}`,
    text: lines.join("\n"),
    replyTo: data.email,
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Something went wrong while sending your message. Please try again, or message us on WhatsApp.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
