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
                languages_code: { _eq: lang },
              },
            ],
          },
        },
      },
    }),
  );
  return items.filter(({ translations }) => translations.length > 0);
});
