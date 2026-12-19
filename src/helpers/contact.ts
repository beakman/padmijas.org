/*
 * Contact form logic: validation, spam checks and email sending.
 * Free of Astro imports so it can be tested with `node --test`.
 *
 * Spam is stopped without third parties or cookies: a hidden field that only
 * bots fill in, and a signed time stamp that says when the form was shown. A
 * person needs more than a few seconds to write a message, and the signature
 * stops a bot from making up the time.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

const REQUEST_TIMEOUT_MS = 10_000;
/** Less than this between showing and sending the form is a bot */
const MIN_FILL_MS = 3_000;
/** A form older than this is sent again with a new stamp */
const MAX_FILL_MS = 24 * 60 * 60 * 1000;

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
/** Hidden input with the signed time at which the form was shown */
export const STARTED_FIELD = "started";

export interface ContactConfig {
  brevoApiUrl?: string;
  brevoApiKey?: string;
  recipientEmail?: string;
  bccEmail?: string;
  /** Signs the time stamps of the form */
  formSecret?: string;
}

export interface ContactValues {
  name: string;
  email: string;
  message: string;
  /** One of CONTACT_TOPICS, or empty */
  topic: string;
  /** Time stamp for the form when it is shown again */
  started: string;
}

export type ContactField = Exclude<keyof ContactValues, "topic" | "started"> | "disclaimer";

export type ContactResult =
  | { status: "success" }
  | { status: "invalid"; errors: ContactField[]; values: ContactValues }
  /** Sent too fast, or from a form too old: it can just be sent again */
  | { status: "timing"; values: ContactValues }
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
    started: readText(data, STARTED_FIELD),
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

const sign = (time: string, secret: string) =>
  createHmac("sha256", secret).update(`contact-form:${time}`).digest("base64url");

/** "<milliseconds>.<signature>" for the moment the form is shown */
export function issueFormToken(secret: string, now = Date.now()): string {
  const time = String(now);
  return `${time}.${sign(time, secret)}`;
}

export type FormTokenCheck = "ok" | "forged" | "too-fast" | "expired";

export function checkFormToken(
  token: string,
  secret: string,
  now = Date.now(),
): FormTokenCheck {
  const [time = "", signature = ""] = token.split(".");
  const expected = Buffer.from(sign(time, secret));
  const given = Buffer.from(signature);
  if (
    !/^\d{13}$/.test(time) ||
    given.length !== expected.length ||
    !timingSafeEqual(given, expected)
  ) {
    return "forged";
  }
  const elapsed = now - Number(time);
  if (elapsed < MIN_FILL_MS) return "too-fast";
  if (elapsed > MAX_FILL_MS) return "expired";
  return "ok";
}

export async function submitContact(
  data: FormData,
  config: ContactConfig,
  fetchFn: typeof fetch = fetch,
  now = Date.now(),
): Promise<ContactResult> {
  // Let bots believe the form was submitted
  if (readText(data, HONEYPOT_FIELD)) return { status: "success" };

  const secret = config.formSecret ?? "";
  const { values, errors } = validateContact(data);
  const check = checkFormToken(values.started, secret, now);
  // Shown again, the form keeps its stamp if it is a real one, so fixing a
  // field quickly does not count as too fast
  const keep = check === "ok" || check === "too-fast";
  const shownAgain = { ...values, started: keep ? values.started : issueFormToken(secret, now) };
  if (errors.length > 0) return { status: "invalid", errors, values: shownAgain };

  const { brevoApiUrl, brevoApiKey, recipientEmail } = config;
  if (!brevoApiUrl || !brevoApiKey || !recipientEmail || !secret) {
    console.error("Contact form: missing Brevo configuration");
    return { status: "error", values: shownAgain };
  }

  // A person whose page was open for days, or across a new release, only has
  // to press Send again; a bot gets nowhere
  if (check !== "ok") {
    console.error(`Contact form: time stamp ${check}`);
    return { status: "timing", values: shownAgain };
  }

  try {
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
  return { status: "error", values: shownAgain };
}
