import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;

export const resend = apiKey ? new Resend(apiKey) : null;

export const RESEND_AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID;

export function isResendConfigured(): boolean {
  return Boolean(apiKey && RESEND_AUDIENCE_ID);
}
