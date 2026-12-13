/*
 * Used by the Docker HEALTHCHECK: a release that cannot serve requests or lacks
 * configuration never replaces the running one. It does not call Directus on
 * purpose, so a CMS outage does not take the whole site down.
 * */
import type { APIRoute } from "astro";
import {
  BREVO_API_KEY,
  BREVO_API_URL,
  DIRECTUS_TOKEN,
  DIRECTUS_URL,
  RECAPTCHA_SECRET_KEY,
  RECAPTCHA_SITE_KEY,
  RECIPIENT_EMAIL,
} from "astro:env/server";

export const prerender = false;

const REQUIRED_CONFIG = {
  BREVO_API_KEY,
  BREVO_API_URL,
  DIRECTUS_TOKEN,
  DIRECTUS_URL,
  RECAPTCHA_SECRET_KEY,
  RECAPTCHA_SITE_KEY,
  RECIPIENT_EMAIL,
};

export const GET: APIRoute = () => {
  const missing = Object.entries(REQUIRED_CONFIG)
    .filter(([, value]) => !value)
    .map(([name]) => name);

  if (missing.length > 0) {
    // Names go to the server log only, the response is public
    console.error(`Health check: missing ${missing.join(", ")}`);
  }

  const healthy = missing.length === 0;
  return Response.json(
    { status: healthy ? "ok" : "error" },
    {
      status: healthy ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    },
  );
};
