/*
 * Binds the contact form logic to the server configuration
 * */
import {
  BCC_EMAIL,
  BREVO_API_KEY,
  BREVO_API_URL,
  RECIPIENT_EMAIL,
} from "astro:env/server";
import {
  issueFormToken,
  submitContact,
  type ContactResult,
} from "@/helpers/contact.ts";

/** HTTP status for a result shown on the same page (success redirects). */
export const CONTACT_STATUS_CODES = {
  invalid: 400,
  timing: 400,
  error: 500,
} as const;

// The Brevo key is secret and already required, so it also signs the time
// stamps of the form. A new key only makes open forms ask to be sent again.
const FORM_SECRET = BREVO_API_KEY;

/** Stamp for a form that is shown for the first time */
export const newFormToken = () => issueFormToken(FORM_SECRET ?? "");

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
    formSecret: FORM_SECRET,
  });
}
