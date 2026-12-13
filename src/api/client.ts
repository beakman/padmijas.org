import { DIRECTUS_TOKEN, DIRECTUS_URL } from "astro:env/server";
import { createDirectus, rest, staticToken } from "@directus/sdk";
import type { Image } from "@/api/types/image.ts";
import type { DogTranslation, DogsFile, Dogs } from "@/api/types/dog.ts";
import type {
  Pages,
  PagesPositions,
  PagesTranslation,
  Position,
} from "./types/pages";
import type { Events, EventsTranslation } from "./types/events";
import type {
  Testimonials,
  TestimonialTranslation,
} from "./types/testimonials";
import type { Global, GlobalTranslation } from "@/api/types/global.ts";
import type { Faqs, FaqTranslation } from "./types/faq";

export type Error = {
  message: string;
  extensions: {
    code: string;
    details: string;
  };
};

export interface Schema {
  animals: Dogs;
  animals_translations: Array<DogTranslation>;
  animals_files: Array<DogsFile>;
  pages: Pages;
  positions: Position;
  pages_positions: Array<PagesPositions>;
  pages_translations: Array<PagesTranslation>;
  events: Events;
  events_translations: Array<EventsTranslation>;
  testimonials: Testimonials;
  testimonials_translations: Array<TestimonialTranslation>;
  global: Global;
  global_translations: Array<GlobalTranslation>;
  faq: Faqs;
  faq_translations: Array<FaqTranslation>;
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
