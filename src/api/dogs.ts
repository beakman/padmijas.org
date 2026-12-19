/*
 * Helper functions to fetch data from Directus API
 * */
import type { Dog } from "@/api/types/dog.ts";
import { getDirectusClient, type Schema } from "@/api/client.ts";
import { readItem, readItems, type QueryFilter } from "@directus/sdk";

const dogFields = [
  "*",
  { profile_picture: ["id", "width", "height"] },
  { translations: ["description"] },
] as const;

const dogFieldsDetail = [
  "*",
  { profile_picture: ["id", "width", "height"] },
  { cover: ["id", "width", "height"] },
  { gallery: [{ directus_files_id: ["id", "width", "height"] }] },
  { translations: ["description"] },
] as const;
const client = getDirectusClient();

export interface DogStatusCount {
  published: number;
  adopted: number;
  reserved: number;
  draft: number;
}

/** In the list, those that have waited the longest come first, without saying it */
export const LONGEST_WAITING_FIRST = ["date_created", "name"];

export async function getDogs(
  filter?: QueryFilter<Schema, Dog>,
  sort: string[] = ["name"],
): Promise<Dog[]> {
  try {
    const response = await client.request(
      readItems("animals", {
        fields: dogFields,
        filter,
        sort: sort as never,
      }),
    );

    return response as Dog[];
  } catch (error) {
    console.error("Error fetching dogs", error);
    return [];
  }
}

/**
 * Dogs marked "adopted" between two dates. An adopted dog is no longer deleted
 * but kept with that status, and the change of status is its last update.
 */
export async function countAdoptedBetween(from: Date, to: Date): Promise<number> {
  try {
    const response = await client.request(
      readItems("animals", {
        fields: ["id"],
        // The SDK types dates as values that cannot be compared; Directus can
        filter: {
          status: { _eq: "adopted" },
          date_updated: { _gte: from.toISOString(), _lt: to.toISOString() },
        } as never,
        limit: -1,
      }),
    );
    return response.length;
  } catch (error) {
    console.error("Error counting adoptions", error);
    return 0;
  }
}

export async function getDogsCounts(): Promise<DogStatusCount> {
  const response = await client.request(
    readItems("animals", {
      fields: ["slug", "status"],
    }),
  );
  return response.reduce(
    (counts, item) => {
      counts[item.status]++;
      return counts;
    },
    { published: 0, adopted: 0, reserved: 0, draft: 0 },
  );
}

// Directus answers 403 and not 404 so as not to reveal what exists
const NOT_FOUND_STATUSES = [403, 404];

const getErrorStatus = (error: unknown) =>
  error instanceof Object &&
  "response" in error &&
  error.response instanceof Response
    ? error.response.status
    : 0;

/**
 * Null when there is no such dog. Throws when Directus fails, which is not the
 * same: search engines forget the pages that answer 404.
 * */
export async function getDogBySlug(
  slug: string,
  lang: string,
): Promise<Dog | null> {
  try {
    const dog = (await client.request(
      readItem("animals", slug, {
        fields: dogFieldsDetail,
        deep: {
          translations: { _filter: { languages_code: { _eq: lang } } },
        },
      }),
    )) as Dog;
    return dog.status === "draft" ? null : dog;
  } catch (error) {
    if (NOT_FOUND_STATUSES.includes(getErrorStatus(error))) return null;
    throw error;
  }
}
