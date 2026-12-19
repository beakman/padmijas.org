/*
 * Made on request, so that new dogs are in it without a new release.
 * */
import type { APIRoute } from "astro";
import { getDogs } from "@/api/dogs";
import { getAlternates, getContentPages } from "@/content/pages";
import { getAlternatePaths, PAGES } from "@/helpers/routes.ts";
import { getDogPath } from "@/helpers/dog.ts";
import { renderSitemap } from "@/helpers/sitemap.ts";

export const prerender = false;

export const GET: APIRoute = async ({ site }) => {
  const [pages, dogs] = await Promise.all([
    getContentPages(),
    getDogs({ status: { _in: ["published", "reserved"] } }),
  ]);
  // The dogs come back empty when Directus fails. An incomplete sitemap would
  // tell search engines to forget the missing pages.
  if (dogs.length === 0) {
    return new Response(null, {
      status: 503,
      headers: { "Cache-Control": "no-store", "Retry-After": "600" },
    });
  }

  const xml = renderSitemap(
    [
      ...PAGES.map((alternates) => ({ alternates })),
      ...[...new Set(pages.map(({ key }) => key))].map((key) => ({
        alternates: getAlternates(pages, key),
        lastModified: pages.find((page) => page.key === key)?.data.updated?.toISOString(),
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
