import type { APIRoute } from "astro";
import { calendarResponse } from "@/api/calendar";

export const prerender = false;

export const GET: APIRoute = ({ params, site }) => calendarResponse(params.id, "es", site);
