import { NextResponse } from "next/server";
import { Resend } from "resend";
import { CONTACT_EMAIL } from "@/content";
import {
  ContactNotificationEmail,
  contactNotificationText,
} from "@/emails/contact-notification";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTH = { name: 100, email: 254, message: 5000 } as const;

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

const readField = (body: Record<string, unknown>, key: string): string =>
  typeof body[key] === "string" ? body[key].trim() : "";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (typeof body !== "object" || body === null) {
    return fail("The message could not be read. Reload the page and try again.", 400);
  }

  const fields = body as Record<string, unknown>;

  // Honeypot: people never see this field. Answer as if it worked.
  if (readField(fields, "website")) {
    return NextResponse.json({ success: true });
  }

  // Line breaks in a name would end up in the email's subject header.
  const name = readField(fields, "name").replace(/\s+/g, " ");
  const email = readField(fields, "email");
  const message = readField(fields, "message");

  if (!name || !email || !message) {
    return fail("Fill in your name, email and message.", 400);
  }
  if (email.length > MAX_LENGTH.email || !EMAIL_PATTERN.test(email)) {
    return fail("Check your email address. It should look like name@example.com.", 400);
  }
  if (name.length > MAX_LENGTH.name) {
    return fail(`Shorten your name to ${MAX_LENGTH.name} characters.`, 400);
  }
  if (message.length > MAX_LENGTH.message) {
    return fail(`Shorten your message to ${MAX_LENGTH.message} characters.`, 400);
  }

  const notSent = `Your message wasn't sent. Email ${CONTACT_EMAIL} instead.`;

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not configured");
    return fail(notSent, 500);
  }

  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: "ArFolio Contact <onboarding@resend.dev>",
    to: [CONTACT_EMAIL],
    replyTo: email,
    subject: `New message from ${name} via ArFolio`,
    react: ContactNotificationEmail({ name, email, message }),
    text: contactNotificationText({ name, email, message }),
  });

  if (error) {
    console.error("Resend send failed:", error);
    return fail(notSent, 502);
  }

  return NextResponse.json({ success: true });
}
