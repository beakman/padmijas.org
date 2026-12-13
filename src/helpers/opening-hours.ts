/*
 * The only place with the opening hours. The home page, the structured data and
 * /llms.txt read them from here, and so do the pages of Directus that have the
 * marker {{horario}}.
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

const OPENING_HOURS: OpeningHours[] = [
  {
    from: "Monday",
    to: "Friday",
    times: [
      ["09:00", "14:00"],
      ["15:00", "18:00"],
    ],
  },
];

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

/**
 * - short: "L-V 9:00 a 14:00 y 15:00 a 18:00"
 * - long: "Lunes a viernes de 9:00 a 14:00 y de 15:00 a 18:00"
 * */
export function formatOpeningHours(
  lang: string,
  style: "short" | "long",
  openingHours = OPENING_HOURS,
) {
  const isShort = style === "short";
  const words = WORDS[lang] ?? WORDS.es;

  return openingHours
    .map(({ from, to, times }) => {
      const days = [...new Set([from, to])]
        .map((day) => formatDay(day, lang, isShort))
        .join(isShort ? "-" : ` ${words.to} `);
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
export const getOpeningHoursData = (openingHours = OPENING_HOURS) =>
  openingHours.flatMap(({ from, to, times }) =>
    times.map(([opens, closes]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAYS.slice(DAYS.indexOf(from), DAYS.indexOf(to) + 1),
      opens,
      closes,
    })),
  );

/** Writes the opening hours where a text from Directus says {{horario}} */
export const fillOpeningHours = (text: string, lang: string) =>
  text.replace(MARKER, formatOpeningHours(lang, "long"));
