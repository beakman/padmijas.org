/*
 * Contact form logic: validation, captcha check and email sending.
 * Free of Astro imports so it can be tested with `node --test`.
 */
const CAPTCHA_VERIFY_URL = "https://www.google.com/recaptcha/api/siteverify";
const CAPTCHA_ACTION = "submit";
/** Google's recommended threshold: 0 is very likely a bot, 1 a person. */
const CAPTCHA_MIN_SCORE = 0.5;
const REQUEST_TIMEOUT_MS = 10_000;

const NAME_MAX_LENGTH = 70; // Brevo's limit for sender names
const EMAIL_MAX_LENGTH = 254;
const MESSAGE_MIN_LENGTH = 3;
const MESSAGE_MAX_LENGTH = 5000;
const EMAIL_PATTERN = /^[^\s@<>"(),:;[\]\\]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i;

export const CONTACT_LIMITS = {
  name: NAME_MAX_LENGTH,
  email: EMAIL_MAX_LENGTH,
  message: MESSAGE_MAX_LENGTH,
} as const;

/** What the message is about. The names go in the email to the shelter. */
export const CONTACT_TOPICS: Record<string, string> = {
  adoptar: "Adoptar",
  acogida: "Casa de acogida",
  voluntariado: "Voluntariado",
  donaciones: "Donaciones",
  otro: "Otra cosa",
};

/** Honeypot input. Misspelled on purpose, real users never see it. */
export const HONEYPOT_FIELD = "emai";

export interface ContactConfig {
  brevoApiUrl?: string;
  brevoApiKey?: string;
  recipientEmail?: string;
  bccEmail?: string;
  recaptchaSecretKey?: string;
}

export interface ContactValues {
  name: string;
  email: string;
  message: string;
  /** One of CONTACT_TOPICS, or empty */
  topic: string;
}

export type ContactField = Exclude<keyof ContactValues, "topic"> | "disclaimer";

export type ContactResult =
  | { status: "success" }
  | { status: "invalid"; errors: ContactField[]; values: ContactValues }
  | { status: "captcha"; values: ContactValues }
  | { status: "error"; values: ContactValues };

const HTML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (char) => HTML_ENTITIES[char]);
}

function readText(data: FormData, field: string): string {
  const value = data.get(field);
  return typeof value === "string" ? value.trim() : "";
}

export function validateContact(data: FormData): {
  values: ContactValues;
  errors: ContactField[];
} {
  const values: ContactValues = {
    name: readText(data, "name").replace(/\s+/g, " "),
    email: readText(data, "email"),
    message: readText(data, "message"),
    // Anything else is ignored: the topic only helps to sort the messages
    topic: Object.hasOwn(CONTACT_TOPICS, readText(data, "topic"))
      ? readText(data, "topic")
      : "",
  };
  const isValid: Record<ContactField, boolean> = {
    name: values.name.length > 0 && values.name.length <= NAME_MAX_LENGTH,
    email:
      values.email.length <= EMAIL_MAX_LENGTH && EMAIL_PATTERN.test(values.email),
    message:
      values.message.length >= MESSAGE_MIN_LENGTH &&
      values.message.length <= MESSAGE_MAX_LENGTH,
    disclaimer: readText(data, "disclaimer") !== "",
  };
  const errors = (Object.keys(isValid) as ContactField[]).filter(
    (field) => !isValid[field],
  );
  return { values, errors };
}

export function buildEmail(values: ContactValues, config: ContactConfig) {
  const sender = { email: values.email, name: values.name };
  const message = escapeHtml(values.message).replace(/\r\n|\r|\n/g, "<br>");
  const topic = CONTACT_TOPICS[values.topic] ?? "";
  return {
    sender,
    replyTo: sender,
    to: [{ email: config.recipientEmail }],
    ...(config.bccEmail && { bcc: [{ email: config.bccEmail }] }),
    subject: topic
      ? `[PAD Mijas] ${topic}: mensaje de ${values.name}`
      : `[PAD Mijas] Nuevo mensaje de ${values.name}`,
    htmlContent: [
      ...(topic ? [`<p><strong>Tema:</strong> ${topic}</p>`] : []),
      `<p><strong>Nombre:</strong> ${escapeHtml(values.name)}</p>`,
      `<p><strong>Email:</strong> ${escapeHtml(values.email)}</p>`,
      `<p><strong>Mensaje:</strong><br>${message}</p>`,
    ].join(""),
  };
}

/** Score and action are only checked when Google reports them (v3 keys). */
export function isHumanCaptcha(response: unknown): boolean {
  if (typeof response !== "object" || response === null) return false;
  const { success, score, action } = response as Record<string, unknown>;
  return (
    success === true &&
    (typeof score !== "number" || score >= CAPTCHA_MIN_SCORE) &&
    (typeof action !== "string" || action === CAPTCHA_ACTION)
  );
}

async function verifyCaptcha(
  token: string,
  secret: string,
  fetchFn: typeof fetch,
): Promise<boolean> {
  if (!token) return false;
  const response = await fetchFn(CAPTCHA_VERIFY_URL, {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  const result = await response.json();
  const isHuman = isHumanCaptcha(result);
  if (!isHuman) {
    console.error("Contact form: captcha rejected", {
      success: result?.success,
      score: result?.score,
      action: result?.action,
      errors: result?.["error-codes"],
    });
  }
  return isHuman;
}

export async function submitContact(
  data: FormData,
  config: ContactConfig,
  fetchFn: typeof fetch = fetch,
): Promise<ContactResult> {
  // Let bots believe the form was submitted
  if (readText(data, HONEYPOT_FIELD)) return { status: "success" };

  const { values, errors } = validateContact(data);
  if (errors.length > 0) return { status: "invalid", errors, values };

  const { brevoApiUrl, brevoApiKey, recipientEmail, recaptchaSecretKey } = config;
  if (!brevoApiUrl || !brevoApiKey || !recipientEmail || !recaptchaSecretKey) {
    console.error("Contact form: missing Brevo or reCAPTCHA configuration");
    return { status: "error", values };
  }

  try {
    const token = readText(data, "g-recaptcha-response");
    if (!(await verifyCaptcha(token, recaptchaSecretKey, fetchFn))) {
      return { status: "captcha", values };
    }

    const response = await fetchFn(brevoApiUrl, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "api-key": brevoApiKey,
      },
      body: JSON.stringify(buildEmail(values, config)),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (response.ok) return { status: "success" };

    console.error("Contact form: Brevo rejected the email", {
      status: response.status,
      body: await response.text(),
    });
  } catch (error) {
    console.error("Contact form: could not send the message", error);
  }
  return { status: "error", values };
}
