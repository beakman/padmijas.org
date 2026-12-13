/*
 * Made on request, so that new dogs are in it without a new release.
 * */
import type { APIRoute } from "astro";
import { getDogs } from "@/api/dogs";
import { getPages } from "@/api/pages";
import {
  getAlternatePaths,
  getPageAlternates,
  PAGES,
} from "@/helpers/routes.ts";
import { getDogPath } from "@/helpers/dog.ts";
import { renderSitemap } from "@/helpers/sitemap.ts";

export const prerender = false;

export const GET: APIRoute = async ({ site }) => {
  const [pages, dogs] = await Promise.all([
    getPages().catch(() => []),
    getDogs({ status: { _in: ["published", "reserved"] } }),
  ]);
  // Both come back empty when Directus fails. An incomplete sitemap would tell
  // search engines to forget the rest of the pages.
  if (pages.length === 0 || dogs.length === 0) {
    return new Response(null, {
      status: 503,
      headers: { "Cache-Control": "no-store", "Retry-After": "600" },
    });
  }

  const xml = renderSitemap(
    [
      ...PAGES.map((alternates) => ({ alternates })),
      ...pages.map((page) => ({
        alternates: getPageAlternates(page.translations),
        lastModified: page.date_updated ?? page.date_created,
      })),
      ...dogs.map((dog) => ({
        alternates: getAlternatePaths(getDogPath(dog.slug, "es")),
        lastModified: dog.date_updated ?? dog.date_created,
      })),
    ],
    site!.href,
  );
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
