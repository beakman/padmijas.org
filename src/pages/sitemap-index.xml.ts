/* The address that search engines knew before /sitemap.xml */
import type { APIRoute } from "astro";

export const prerender = false;

export const GET: APIRoute = ({ redirect }) => redirect("/sitemap.xml", 301);
