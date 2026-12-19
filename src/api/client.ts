import { DIRECTUS_TOKEN, DIRECTUS_URL } from "astro:env/server";
import { createDirectus, rest, staticToken } from "@directus/sdk";
import type { Image } from "@/api/types/image.ts";
import type { DogTranslation, DogsFile, Dogs } from "@/api/types/dog.ts";
import type { Events, EventsTranslation } from "./types/events";

export type Error = {
  message: string;
  extensions: {
    code: string;
    details: string;
  };
};

/** Directus keeps the dogs and the events; the rest of the content is in src/content */
export interface Schema {
  animals: Dogs;
  animals_translations: Array<DogTranslation>;
  animals_files: Array<DogsFile>;
  events: Events;
  events_translations: Array<EventsTranslation>;
  directus_files: Array<Image>;
}

/** Without it, pages wait for minutes when Directus does not answer */
const TIMEOUT = 5000;

export function getDirectusClient() {
  return createDirectus<Schema>(DIRECTUS_URL)
    .with(
      rest({
        onRequest: (options) => ({
          ...options,
          signal: AbortSignal.timeout(TIMEOUT),
        }),
      }),
    )
    .with(staticToken(DIRECTUS_TOKEN));
}

export function getAssetURL(assetId: string, format?: string) {
  return `${DIRECTUS_URL}/assets/${assetId}${format ? `?key=${format}` : ""}`;
}
