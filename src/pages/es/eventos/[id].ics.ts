/*
 * "Añadir al calendario": a calendar file with one upcoming event. Phones and
 * calendar apps open it and offer to save the event.
 */
import type { APIRoute } from "astro";
import { getEvents } from "@/api/events";
import { buildCalendar } from "@/helpers/events.ts";

export const prerender = false;

export const GET: APIRoute = async ({ params, site }) => {
  const events = await getEvents("es");
  const event = events.find(({ id }) => String(id) === params.id);
  if (!event) return new Response(null, { status: 404 });

  const [{ title, description }] = event.translations;
  const calendar = buildCalendar({
    id: event.id,
    datetime: event.datetime,
    title,
    description,
    address: event.address,
    url: new URL("/es/eventos/", site).href,
  });
  if (!calendar) return new Response(null, { status: 404 });

  return new Response(calendar, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="pad-evento-${event.id}.ics"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
};
