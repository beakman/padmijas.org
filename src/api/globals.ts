/*
 * Helper functions to fetch data from Directus API
 * */
import type { Global } from "@/api/types/global.ts";
import { getDirectusClient } from "@/api/client.ts";
import { withCache } from "@/helpers/cache.ts";
import {
  DEFAULT_OPENING_HOURS,
  parseOpeningHours,
} from "@/helpers/opening-hours.ts";
import { readSingleton } from "@directus/sdk";

// All the fields of the translation, so global_message_href works as soon as it exists
const globalFields = ["*", { translations: ["*"] }] as const;
const client = getDirectusClient();

const loadGlobal = withCache(async (lang: string) => {
  const { opening_hours, ...global } = (await client.request<Global>(
    readSingleton("global", {
      fields: globalFields,
      deep: {
        translations: {
          _filter: {
            languages_code: { _eq: lang },
          },
        },
      },
    }),
  )) as Global;
  return { ...global, openingHours: parseOpeningHours(opening_hours) };
});

/** Null when Directus fails: pages work without the announcement */
export async function getGlobal(lang: string) {
  try {
    return await loadGlobal(lang);
  } catch (error) {
    console.error("Error fetching the global settings", error);
    return null;
  }
}

export const getOpeningHours = async (lang: string) =>
  (await getGlobal(lang))?.openingHours ?? DEFAULT_OPENING_HOURS;
