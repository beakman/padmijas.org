// The dogs, and most of the visitors, live in Spain. The server uses UTC.
const TIME_ZONE = "Europe/Madrid";

const isLeapYear = (year: number) =>
  (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

/** "2026-12-15" in Spain */
const getToday = (now: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(now);

/** The years that a dog turns today, or null if it is not its birthday */
export function getBirthdayAge(
  birthDate: string | Date | null | undefined,
  now = new Date(),
): number | null {
  if (!birthDate) return null;
  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) return null;

  const today = getToday(now);
  const year = Number(today.slice(0, 4));
  const monthAndDay = birth.toISOString().slice(5, 10);
  // Born on a 29th of February: they also deserve a party the other years
  const birthday =
    monthAndDay === "02-29" && !isLeapYear(year) ? "02-28" : monthAndDay;

  const age = year - birth.getUTCFullYear();
  return age > 0 && today.slice(5) === birthday ? age : null;
}
