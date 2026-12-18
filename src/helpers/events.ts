/*
 * Events of Directus. Their `datetime` has no time zone: it is the time on the
 * clocks of Mijas, so it is read as written and never moved to the time zone
 * of the server.
 */

export const TIME_ZONE = "Europe/Madrid";

interface WallTime {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
}

const WALL_TIME = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/;
const pad = (value: number) => String(value).padStart(2, "0");

/** The date and time as written in Directus, or null when it is not a date */
export function parseWallTime(datetime: string | Date): WallTime | null {
  if (datetime instanceof Date) {
    if (Number.isNaN(datetime.getTime())) return null;
    return {
      year: datetime.getFullYear(),
      month: datetime.getMonth() + 1,
      day: datetime.getDate(),
      hour: datetime.getHours(),
      minute: datetime.getMinutes(),
    };
  }
  const match = WALL_TIME.exec(datetime ?? "");
  if (!match) return null;
  const [year, month, day, hour = 0, minute = 0] = match.slice(1).map(Number);
  return { year, month, day, hour, minute };
}

/** "2027-01-24" */
const toDay = ({ year, month, day }: WallTime) => `${year}-${pad(month)}-${pad(day)}`;

/** The day it is now in Mijas, "2026-12-18" */
export const getToday = (now: Date = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(now);

/**
 * Upcoming events, soonest first, stay upcoming until their day ends. Past
 * ones go newest first. Events without a date are left out.
 */
export function splitEvents<T extends { datetime: string | Date }>(
  events: T[],
  now: Date = new Date(),
) {
  const today = getToday(now);
  const dated = events.flatMap((event) => {
    const time = parseWallTime(event.datetime);
    return time ? [{ event, key: `${toDay(time)}T${pad(time.hour)}:${pad(time.minute)}` }] : [];
  });
  const upcoming = dated
    .filter(({ key }) => key.slice(0, 10) >= today)
    .sort((a, b) => a.key.localeCompare(b.key));
  const past = dated
    .filter(({ key }) => key.slice(0, 10) < today)
    .sort((a, b) => b.key.localeCompare(a.key));
  return {
    upcoming: upcoming.map(({ event }) => event),
    past: past.map(({ event }) => event),
  };
}

const WORDS = {
  at: { es: "a las", en: "at" },
};

/** The ways an event page writes its date */
export function formatEventDate(datetime: string | Date, lang: string) {
  const time = parseWallTime(datetime);
  if (!time) return null;
  const locale = lang === "en" ? "en-GB" : "es";
  // A date in UTC, written in UTC, keeps the wall time as it is
  const date = Date.UTC(time.year, time.month - 1, time.day, time.hour, time.minute);
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...options }).format(date);
  const longDate = format({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const clock = `${pad(time.hour)}:${pad(time.minute)}`;
  const at = WORDS.at[lang === "en" ? "en" : "es"];
  return {
    /** "2027-01-24" */
    day: toDay(time),
    /** "sábado" */
    weekday: format({ weekday: "long" }),
    /** "24" */
    dayNumber: String(time.day),
    /** "enero" */
    month: format({ month: "long" }),
    /** "Sábado, 24 de enero de 2027, a las 10:00" */
    long: `${longDate.charAt(0).toUpperCase()}${longDate.slice(1)}, ${at} ${clock}`,
    /** "25 oct 2024" */
    short: format({ day: "numeric", month: "short", year: "numeric" }).replace(".", ""),
  };
}

/** "+01:00" in winter and "+02:00" in summer, for that wall time in Mijas */
export function getOffset(time: WallTime): string {
  const guess = new Date(Date.UTC(time.year, time.month - 1, time.day, time.hour, time.minute));
  const name =
    new Intl.DateTimeFormat("en", { timeZone: TIME_ZONE, timeZoneName: "longOffset" })
      .formatToParts(guess)
      .find(({ type }) => type === "timeZoneName")?.value ?? "GMT";
  return name === "GMT" ? "+00:00" : name.replace("GMT", "");
}

/** "2027-01-24T10:00:00+01:00", as structured data wants it */
export function toIsoDateTime(datetime: string | Date): string | null {
  const time = parseWallTime(datetime);
  if (!time) return null;
  return `${toDay(time)}T${pad(time.hour)}:${pad(time.minute)}:00${getOffset(time)}`;
}

/** "5 €", "Entrada libre", or null when Directus has no price */
export function formatPrice(price: number | null | undefined, lang: string) {
  if (price === null || price === undefined) return null;
  if (price === 0) return lang === "en" ? "Free entry" : "Entrada libre";
  return new Intl.NumberFormat(lang === "en" ? "en-GB" : "es", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: Number.isInteger(price) ? 0 : 2,
  }).format(price);
}

/** "mercadillo" becomes "Mercadillo" */
export const formatCategory = (category: string | null | undefined) =>
  category ? `${category.charAt(0).toUpperCase()}${category.slice(1)}` : "";

/** The link of Directus, or a search for the address */
export const getDirectionsUrl = (location?: string | null, address?: string | null) =>
  location ||
  (address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
    : null);

// Directus does not say when an event ends
const DEFAULT_DURATION = "PT2H";

/** Text values of a calendar file escape these characters */
const escapeText = (text: string) =>
  text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");

/** Lines of a calendar file are at most 75 bytes: longer ones go on with a space */
function foldLine(line: string): string {
  const parts: string[] = [];
  let current = "";
  let bytes = 0;
  for (const char of line) {
    const size = Buffer.byteLength(char);
    if (bytes + size > (parts.length ? 74 : 75)) {
      parts.push(current);
      current = "";
      bytes = 0;
    }
    current += char;
    bytes += size;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

interface CalendarEvent {
  id: number | string;
  datetime: string | Date;
  title: string;
  description?: string | null;
  address?: string | null;
  url: string;
}

/** A calendar file with one event, for "Add to calendar" */
export function buildCalendar(event: CalendarEvent, now: Date = new Date()): string | null {
  const time = parseWallTime(event.datetime);
  if (!time) return null;
  const start = `${time.year}${pad(time.month)}${pad(time.day)}T${pad(time.hour)}${pad(time.minute)}00`;
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PAD Mijas//Eventos//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:event-${event.id}@padmijas.org`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=${TIME_ZONE}:${start}`,
    `DURATION:${DEFAULT_DURATION}`,
    `SUMMARY:${escapeText(event.title)}`,
    ...(event.description ? [`DESCRIPTION:${escapeText(event.description)}`] : []),
    ...(event.address ? [`LOCATION:${escapeText(event.address)}`] : []),
    `URL:${event.url}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return `${lines.map(foldLine).join("\r\n")}\r\n`;
}
