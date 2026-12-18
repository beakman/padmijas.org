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

export type Season = "winter" | "summer";
export type OpeningSchedule = Record<Season, OpeningHours[]>;

/** A row of the field of Directus: one period of a group of days */
export interface OpeningHoursRow {
  /** Empty when the period is the same all year */
  season?: Season | "" | null;
  from: string;
  to: string;
  opens: string;
  closes: string;
}

/** First and last day of the summer hours, as month and day */
export const SUMMER = { from: "06-15", to: "09-15" };

const getDefaultHours = (afternoon: [string, string]): OpeningHours[] => [
  { from: "Monday", to: "Friday", times: [["09:00", "14:00"], afternoon] },
  { from: "Saturday", to: "Sunday", times: [["09:00", "14:00"]] },
];

/** Used while the field of Directus is missing, empty or wrong */
export const DEFAULT_OPENING_HOURS: OpeningSchedule = {
  winter: getDefaultHours(["15:00", "18:00"]),
  summer: getDefaultHours(["16:00", "19:00"]),
};

// Directus adds the seconds
const TIME = /^([01]\d|2[0-3]):[0-5]\d(:\d\d)?$/;
const MARKER = /\{\{\s*horario\s*\}\}/g;

const WORDS: Record<
  string,
  Record<"from" | "to" | "and" | "summer" | "rest", string>
> = {
  es: {
    from: "de",
    to: "a",
    and: "y",
    summer: "Horario de verano",
    rest: "El resto del año",
  },
  en: {
    from: "from",
    to: "to",
    and: "and",
    summer: "Summer hours",
    rest: "The rest of the year",
  },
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
const isSeason = (season: unknown) =>
  !season || season === "winter" || season === "summer";
const isTime = (time: unknown) => typeof time === "string" && TIME.test(time);

function isValidRow(row: OpeningHoursRow) {
  return (
    isDay(row?.from) &&
    isSeason(row.season) &&
    isDay(row.to) &&
    DAYS.indexOf(row.from) <= DAYS.indexOf(row.to) &&
    isTime(row.opens) &&
    isTime(row.closes) &&
    row.opens < row.closes
  );
}

/** Joins the rows of the same days, in the order of the week */
function groupRows(rows: OpeningHoursRow[]): OpeningHours[] {
  const groups = Map.groupBy(rows, ({ from, to }) => `${from} ${to}`);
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
 * Wrong rows are left out, and without any good row the default hours are used.
 * A season without rows has the hours of the other one.
 * */
export function parseOpeningHours(rows: unknown): OpeningSchedule {
  const all: OpeningHoursRow[] = Array.isArray(rows) ? rows : [];
  const valid = all.filter(isValidRow);
  if (valid.length < all.length) {
    console.warn("Wrong rows in the opening hours of Directus", all);
  }
  if (valid.length === 0) return DEFAULT_OPENING_HOURS;

  const getHours = (season: Season) =>
    groupRows(valid.filter((row) => !row.season || row.season === season));
  const winter = getHours("winter");
  const summer = getHours("summer");
  return {
    winter: winter.length > 0 ? winter : summer,
    summer: summer.length > 0 ? summer : winter,
  };
}

/** "2026-12-13", the date in Mijas whatever the time zone of the server is */
const getToday = (now: Date) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid" }).format(now);

export function getSeason(now = new Date()): Season {
  const day = getToday(now).slice(5);
  return day >= SUMMER.from && day <= SUMMER.to ? "summer" : "winter";
}

const hasSeasons = ({ winter, summer }: OpeningSchedule) =>
  JSON.stringify(winter) !== JSON.stringify(summer);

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

/**
 * One row for each group of days, for tables of hours:
 * { days: "Lunes a viernes", times: "9:00 a 14:00 y 15:00 a 18:00" }
 * */
export function formatOpeningRows(lang: string, openingHours: OpeningHours[]) {
  const words = WORDS[lang] ?? WORDS.es;
  return openingHours.map(({ from, to, times }) => {
    const areTogether = DAYS.indexOf(to) - DAYS.indexOf(from) === 1;
    const days = [...new Set([from, to])]
      .map((day) => formatDay(day, lang, false))
      .join(` ${areTogether ? words.and : words.to} `);
    return {
      days: capitalize(days),
      times: times
        .map(([opens, closes]) =>
          [formatTime(opens, lang), formatTime(closes, lang)].join(
            ` ${words.to} `,
          ),
        )
        .join(` ${words.and} `),
    };
  });
}

/** How many days of the week the shelter opens */
export const countOpenDays = (openingHours: OpeningHours[]) =>
  new Set(
    openingHours.flatMap(({ from, to }) =>
      DAYS.slice(DAYS.indexOf(from), DAYS.indexOf(to) + 1),
    ),
  ).size;

/** "15 de junio" */
const formatSummerDay = (day: string, lang: string) =>
  new Intl.DateTimeFormat(lang, {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`2024-${day}T00:00:00Z`));

/**
 * The hours of the whole year: "Lunes a viernes de 9:00 a 14:00 y de 15:00 a
 * 18:00. Horario de verano (15 de junio a 15 de septiembre): lunes a viernes
 * de 9:00 a 14:00 y de 16:00 a 19:00"
 * */
export function formatOpeningSchedule(lang: string, schedule: OpeningSchedule) {
  const winter = formatOpeningHours(lang, "long", schedule.winter);
  if (!hasSeasons(schedule)) return winter;

  const words = WORDS[lang] ?? WORDS.es;
  const summer = formatOpeningHours(lang, "long", schedule.summer);
  const dates = [SUMMER.from, SUMMER.to]
    .map((day) => formatSummerDay(day, lang))
    .join(` ${words.to} `);
  // The names of the days have a capital letter in English
  const text =
    lang === "en" ? summer : summer[0].toLowerCase() + summer.slice(1);
  return `${winter}. ${words.summer} (${dates}): ${text}`;
}

/**
 * The hours of the other season, to go under those of now. Null when they are
 * the same all year. "Horario de verano (15 de junio a 15 de septiembre):
 * lunes a viernes de 9:00 a 14:00 y de 16:00 a 19:00"
 * */
export function formatOtherSeason(
  lang: string,
  schedule: OpeningSchedule,
  now = new Date(),
) {
  if (!hasSeasons(schedule)) return null;
  const words = WORDS[lang] ?? WORDS.es;
  const isSummer = getSeason(now) === "summer";
  const hours = formatOpeningHours(
    lang,
    "long",
    isSummer ? schedule.winter : schedule.summer,
  );
  const text = lang === "en" ? hours : hours[0].toLowerCase() + hours.slice(1);
  if (isSummer) return `${words.rest}: ${text}`;
  const dates = [SUMMER.from, SUMMER.to]
    .map((day) => formatSummerDay(day, lang))
    .join(` ${words.to} `);
  return `${words.summer} (${dates}): ${text}`;
}

const addDays = (date: string, days: number) =>
  new Date(Date.parse(date) + days * DAY_MS).toISOString().slice(0, 10);

/** The winter and the summer of now, or the next one */
function getSeasonDates(now: Date) {
  const today = getToday(now);
  const year = Number(today.slice(0, 4));
  const isAfterSummer = today.slice(5) > SUMMER.to;
  const summerYear = isAfterSummer ? year + 1 : year;
  const isSummer = getSeason(now) === "summer";
  // In summer, the next winter. Otherwise, the one that ends with the summer
  const winterYear = isSummer ? year : summerYear - 1;

  return {
    winter: {
      validFrom: addDays(`${winterYear}-${SUMMER.to}`, 1),
      validThrough: addDays(`${winterYear + 1}-${SUMMER.from}`, -1),
    },
    summer: {
      validFrom: `${summerYear}-${SUMMER.from}`,
      validThrough: `${summerYear}-${SUMMER.to}`,
    },
  };
}

const getHoursData = (openingHours: OpeningHours[], dates = {}) =>
  openingHours.flatMap(({ from, to, times }) =>
    times.map(([opens, closes]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAYS.slice(DAYS.indexOf(from), DAYS.indexOf(to) + 1),
      opens,
      closes,
      ...dates,
    })),
  );

/** For search engines, see https://schema.org/OpeningHoursSpecification */
export function getOpeningHoursData(
  schedule: OpeningSchedule,
  now = new Date(),
) {
  if (!hasSeasons(schedule)) return getHoursData(schedule.winter);
  const dates = getSeasonDates(now);
  return [
    ...getHoursData(schedule.winter, dates.winter),
    ...getHoursData(schedule.summer, dates.summer),
  ];
}

/** Writes the opening hours where a text from Directus says {{horario}} */
export const fillOpeningHours = (
  text: string,
  lang: string,
  schedule: OpeningSchedule,
) => text.replace(MARKER, formatOpeningSchedule(lang, schedule));
