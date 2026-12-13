/*
 * Binds the contact form logic to the server configuration
 * */
import {
  BCC_EMAIL,
  BREVO_API_KEY,
  BREVO_API_URL,
  RECAPTCHA_SECRET_KEY,
  RECIPIENT_EMAIL,
} from "astro:env/server";
import { submitContact, type ContactResult } from "@/helpers/contact.ts";

/** HTTP status for a result shown on the same page (success redirects). */
export const CONTACT_STATUS_CODES = {
  invalid: 400,
  captcha: 400,
  error: 500,
} as const;

export async function handleContactRequest(
  request: Request,
): Promise<ContactResult | null> {
  if (request.method !== "POST") return null;

  const data = await request.formData().catch(() => new FormData());
  return submitContact(data, {
    brevoApiUrl: BREVO_API_URL,
    brevoApiKey: BREVO_API_KEY,
    recipientEmail: RECIPIENT_EMAIL,
    bccEmail: BCC_EMAIL,
    recaptchaSecretKey: RECAPTCHA_SECRET_KEY,
  });
}
