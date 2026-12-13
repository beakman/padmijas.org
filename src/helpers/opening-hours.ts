/*
 * The opening hours come from the field "opening_hours" of the global settings
 * of Directus, see getOpeningHours in api/globals.ts. The home page, the
 * structured data, /llms.txt and the marker {{horario}} use them.
 * */
const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;
type Day = (typeof DAYS)[number];

export interface OpeningHours {
  from: Day;
  to: Day;
  /** [opens, closes], in 24-hour format */
  times: Array<[string, string]>;
}

/** A row of the field of Directus: one period of a group of days */
export interface OpeningHoursRow {
  from: string;
  to: string;
  opens: string;
  closes: string;
}

/** Used while the field of Directus is missing, empty or wrong */
export const DEFAULT_OPENING_HOURS: OpeningHours[] = [
  {
    from: "Monday",
    to: "Friday",
    times: [
      ["09:00", "14:00"],
      ["15:00", "18:00"],
    ],
  },
];

// Directus adds the seconds
const TIME = /^([01]\d|2[0-3]):[0-5]\d(:\d\d)?$/;
const MARKER = /\{\{\s*horario\s*\}\}/g;

const WORDS: Record<string, Record<"from" | "to" | "and", string>> = {
  es: { from: "de", to: "a", and: "y" },
  en: { from: "from", to: "to", and: "and" },
};

// A Monday, to get the names of the days and the format of the time from Intl
const MONDAY = Date.UTC(2024, 0, 1);
const DAY_MS = 24 * 60 * 60 * 1000;

const capitalize = (text: string) => text[0].toUpperCase() + text.slice(1);

function formatDay(day: Day, lang: string, isShort: boolean) {
  // "L" in Spanish, "Mon" in English
  const shortName = lang === "es" ? "narrow" : "short";
  return new Intl.DateTimeFormat(lang, {
    weekday: isShort ? shortName : "long",
    timeZone: "UTC",
  }).format(MONDAY + DAYS.indexOf(day) * DAY_MS);
}

function formatTime(time: string, lang: string) {
  return (
    new Intl.DateTimeFormat(lang, {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "UTC",
    })
      .format(new Date(`2024-01-01T${time}:00Z`))
      // Intl puts a narrow space before AM and PM
      .replace(/\s/g, " ")
  );
}

const isDay = (day: unknown): day is Day => DAYS.includes(day as Day);
const isTime = (time: unknown) => typeof time === "string" && TIME.test(time);

function isValidRow(row: OpeningHoursRow) {
  return (
    isDay(row?.from) &&
    isDay(row.to) &&
    DAYS.indexOf(row.from) <= DAYS.indexOf(row.to) &&
    isTime(row.opens) &&
    isTime(row.closes) &&
    row.opens < row.closes
  );
}

/**
 * Joins the rows of the same days, in the order of the week. Wrong rows are
 * left out, and without any good row the default hours are used.
 * */
export function parseOpeningHours(rows: unknown): OpeningHours[] {
  const all: OpeningHoursRow[] = Array.isArray(rows) ? rows : [];
  const valid = all.filter(isValidRow);
  if (valid.length < all.length) {
    console.warn("Wrong rows in the opening hours of Directus", all);
  }
  if (valid.length === 0) return DEFAULT_OPENING_HOURS;

  const groups = Map.groupBy(valid, ({ from, to }) => `${from} ${to}`);
  return [...groups.values()]
    .map((group) => ({
      from: group[0].from as Day,
      to: group[0].to as Day,
      times: group
        .map(({ opens, closes }): [string, string] => [
          opens.slice(0, 5),
          closes.slice(0, 5),
        ])
        .sort(([a], [b]) => a.localeCompare(b)),
    }))
    .sort((a, b) => DAYS.indexOf(a.from) - DAYS.indexOf(b.from));
}

/**
 * - short: "L-V 9:00 a 14:00 y 15:00 a 18:00"
 * - long: "Lunes a viernes de 9:00 a 14:00 y de 15:00 a 18:00"
 * */
export function formatOpeningHours(
  lang: string,
  style: "short" | "long",
  openingHours: OpeningHours[],
) {
  const isShort = style === "short";
  const words = WORDS[lang] ?? WORDS.es;

  return openingHours
    .map(({ from, to, times }) => {
      const areTogether = DAYS.indexOf(to) - DAYS.indexOf(from) === 1;
      const days = [...new Set([from, to])]
        .map((day) => formatDay(day, lang, isShort))
        .join(isShort ? "-" : ` ${areTogether ? words.and : words.to} `);
      const periods = times
        .map(([opens, closes]) =>
          [
            isShort ? "" : `${words.from} `,
            formatTime(opens, lang),
            ` ${words.to} `,
            formatTime(closes, lang),
          ].join(""),
        )
        .join(` ${words.and} `);
      return `${capitalize(days)} ${periods}`;
    })
    .join(isShort ? " · " : ". ");
}

/** For search engines, see https://schema.org/OpeningHoursSpecification */
export const getOpeningHoursData = (openingHours: OpeningHours[]) =>
  openingHours.flatMap(({ from, to, times }) =>
    times.map(([opens, closes]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAYS.slice(DAYS.indexOf(from), DAYS.indexOf(to) + 1),
      opens,
      closes,
    })),
  );

/** Writes the opening hours where a text from Directus says {{horario}} */
export const fillOpeningHours = (
  text: string,
  lang: string,
  openingHours: OpeningHours[],
) => text.replace(MARKER, formatOpeningHours(lang, "long", openingHours));
