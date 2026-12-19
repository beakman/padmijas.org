/*
 * Helper functions to fetch data from Directus API
 * */
import type { Events } from "@/api/types/events";
import { getDirectusClient } from "@/api/client.ts";
import { withCache } from "@/helpers/cache.ts";
import { readItems } from "@directus/sdk";

const eventFields = [
  "*",
  { cover: ["id", "width", "height"] },
  {
    translations: ["*"],
  },
] as const;
const client = getDirectusClient();

/** The text in Spanish stands in where an event has none in the language asked */
const FALLBACK = "es";

/** Throws when Directus fails and there is no copy */
export const getEvents = withCache(async (lang: string): Promise<Events> => {
  const items = await client.request<Events>(
    readItems("events", {
      fields: eventFields,
      filter: {
        status: {
          _neq: "draft",
        },
      },
      deep: {
        translations: {
          _filter: {
            _and: [
              {
                languages_code: { _in: [...new Set([lang, FALLBACK])] },
              },
            ],
          },
        },
      },
    }),
  );
  const rank = (code: unknown) => (code === lang ? 0 : 1);
  return items
    .filter(({ translations }) => translations.length > 0)
    .map((item) => ({
      ...item,
      // The one in the language asked comes first, which is the one shown
      translations: [...item.translations].sort(
        (a, b) => rank(a.languages_code) - rank(b.languages_code),
      ),
    }));
});
