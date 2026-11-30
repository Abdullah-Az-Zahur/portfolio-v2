// app/(backend)/api/send/route.ts
import { NextResponse } from "next/server";
import { consumeRateLimit } from "@/lib/rate-limit/rateLimit";
import { contactRateLimitPolicy } from "@/lib/rate-limit/policies";
import {
  ContactFormRequestError,
  isContactJsonRequest,
  parseContactForm,
} from "@/lib/contact/contactForm";
import { sendContactEmail } from "@/lib/contact/sendContactEmail";
import type { ContactFormData } from "@/lib/contact/contactForm";

export async function POST(request: Request) {
  if (!isContactJsonRequest(request)) {
    return NextResponse.json(
      { success: false, message: "Send contact form data as JSON." },
      { status: 415 },
    );
  }

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  if (!emailUser || !emailPass) {
    return NextResponse.json(
      { success: false, message: "Email service is not configured." },
      { status: 503 },
    );
  }

  try {
    const rateLimit = await consumeRateLimit(request, contactRateLimitPolicy);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many messages. Please try again later.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
        },
      );
    }
  } catch (error) {
    console.error("Failed to enforce contact form rate limit", error);
    return NextResponse.json(
      {
        success: false,
        message: "Contact service is temporarily unavailable.",
      },
      { status: 503 },
    );
  }

  let contactForm: ContactFormData;
  try {
    contactForm = await parseContactForm(request);
  } catch (error) {
    if (error instanceof ContactFormRequestError) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: error.status },
      );
    }
    console.error("Failed to parse contact form request", error);
    return NextResponse.json(
      { success: false, message: "Unable to process contact form data." },
      { status: 500 },
    );
  }

  try {
    await sendContactEmail(contactForm, emailUser, emailPass);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to send contact form email", error);
    return NextResponse.json(
      { success: false, message: "Unable to send your message." },
      { status: 500 },
    );
  }
}
