/*
 * "Añadir al calendario": a calendar file with one upcoming event. Phones and
 * calendar apps open it and offer to save the event.
 */
import { getEvents } from "@/api/events";
import { buildCalendar } from "@/helpers/events.ts";
import { getEventsPath } from "@/helpers/routes.ts";

export async function calendarResponse(id: string | undefined, lang: string, site?: URL) {
  const events = await getEvents(lang);
  const event = events.find((item) => String(item.id) === id);
  if (!event) return new Response(null, { status: 404 });

  const [{ title, description }] = event.translations;
  const calendar = buildCalendar({
    id: event.id,
    datetime: event.datetime,
    title,
    description,
    address: event.address,
    url: new URL(getEventsPath(lang), site).href,
  });
  if (!calendar) return new Response(null, { status: 404 });

  return new Response(calendar, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="pad-${lang === "en" ? "event" : "evento"}-${event.id}.ics"`,
    },
  });
}
