/*
 * What used to live in the global settings of Directus. Change it here, and
 * the pull request shows the change before it goes live.
 */
import { DEFAULT_OPENING_HOURS, type OpeningSchedule } from "@/helpers/opening-hours.ts";

/** Visiting hours, all year and in summer (15 June to 15 September) */
export const OPENING_HOURS: OpeningSchedule = DEFAULT_OPENING_HOURS;

/** What adopting costs, in euros: the home page, the profiles and the FAQ */
export const ADOPTION_FEE = 250;

/**
 * Adoptions that happened before the website could count them. Until December
 * 2026 an adopted dog was deleted from Directus; 45 dogs were deleted by the
 * PAD Mijas account in 2026 up to 19 December (from the activity log). From
 * `countedFrom` on, an adopted dog is kept with the status "adopted", and the
 * website counts those itself.
 */
export const ADOPTIONS_BEFORE_COUNTING = { year: 2026, count: 45, countedFrom: "2026-12-19" };

export const EMAIL = "padmijas@gmail.com";

export const TEAMING_URL = "https://www.teaming.net/pad-protectoradeanimalesdomesticos";
export const MEMBER_FORM_URL = "https://forms.gle/K8Y9GHcyNttbWN8t8";

/**
 * The purple line over the header. Leave `message` empty to hide it; `href`
 * is optional.
 */
export const BANNER: { message: Record<"es" | "en", string>; href?: Record<"es" | "en", string> } = {
  message: {
    es: "Buscamos casas de acogida para estas Navidades",
    en: "We're looking for foster homes this Christmas",
  },
  href: { es: "/es/casa-de-acogida/", en: "/en/foster-home/" },
};
