/*
 * Helper functions to fetch data from Directus API
 * */
import type { Pages } from "@/api/types/pages";
import { getDirectusClient } from "@/api/client.ts";
import { withCache } from "@/helpers/cache.ts";
import { readItems } from "@directus/sdk";

const pageFields = [
  "*",
  { cover: ["id", "width", "height"] },
  { positions: ["positions_slug"] },
  { translations: ["*"] },
] as const;
const client = getDirectusClient();

const loadPages = withCache(() =>
  client.request<Pages>(
    readItems("pages", {
      fields: pageFields,
      filter: { status: { _neq: "draft" } },
    }),
  ),
);

/**
 * All the pages, or only those of some positions, with all their translations
 * or only those of a language. Pages without any translation are left out.
 * Throws when Directus fails and there is no copy.
 * */
export async function getPages(
  positions?: string[],
  lang?: string,
): Promise<Pages> {
  const pages = await loadPages();
  return pages
    .filter(
      (page) =>
        !positions ||
        page.positions.some(({ positions_slug }) =>
          positions.includes(positions_slug),
        ),
    )
    .map((page) => ({
      ...page,
      translations: page.translations.filter(
        ({ languages_code }) => !lang || languages_code === lang,
      ),
    }))
    .filter(({ translations }) => translations.length > 0);
}

/** The page with that address in that language, or null */
export async function getPageBySlug(slug: string, lang: string) {
  const pages = await getPages();
  for (const page of pages) {
    const translation = page.translations.find(
      (item) => item.languages_code === lang && item.slug === slug,
    );
    if (translation) return { page, translation };
  }
  return null;
}
