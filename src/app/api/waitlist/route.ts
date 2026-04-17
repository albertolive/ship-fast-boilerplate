import { NextResponse } from "next/server";
import { RESEND_AUDIENCE_ID, isResendConfigured, resend } from "@/lib/resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: { email?: string };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const email = (payload.email ?? "").trim().toLowerCase();
  if (!email || !EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  if (!isResendConfigured() || !resend) {
    // Dev/preview mode — accept but don't persist.
    // Wire RESEND_API_KEY + RESEND_AUDIENCE_ID before production deploy.
    return NextResponse.json({ ok: true, mode: "stub" });
  }

  try {
    const { error } = await resend.contacts.create({
      email,
      audienceId: RESEND_AUDIENCE_ID as string,
      unsubscribed: false,
    });
    if (error) {
      // Duplicate contact is not an error — Resend returns 200 with error.name === "validation_error" in some cases
      const message = error.message || "resend_error";
      if (message.toLowerCase().includes("already exists")) {
        return NextResponse.json({ ok: true, mode: "duplicate" });
      }
      return NextResponse.json({ error: "resend_failed", detail: message }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown_error";
    return NextResponse.json({ error: "resend_exception", detail: message }, { status: 500 });
  }
}
