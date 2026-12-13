/*
 * Helper functions to fetch data from Directus API
 * */
import type { Global } from "@/api/types/global.ts";
import { getDirectusClient } from "@/api/client.ts";
import { readSingleton } from "@directus/sdk";

const globalFields = ["*", { translations: ["global_message"] }] as const;
const client = getDirectusClient();

/** Null when Directus fails: pages work without the announcement */
export async function getGlobal(lang?: string): Promise<Global | null> {
  try {
    return (await client.request<Global>(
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
  } catch (error) {
    console.error("Error fetching the announcement", error);
    return null;
  }
}
