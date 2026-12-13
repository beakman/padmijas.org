/*
 * Helper functions to fetch data from Directus API
 * */
import type { Testimonials } from "@/api/types/testimonials.ts";
import { getDirectusClient } from "@/api/client.ts";
import { withCache } from "@/helpers/cache.ts";
import { readItems } from "@directus/sdk";

const testimonialFields = [
  "*",
  { profile_picture: ["id", "width", "height"] },
  { translations: ["message"] },
] as const;
const client = getDirectusClient();

const loadTestimonials = withCache(
  async (lang: string): Promise<Testimonials> => {
    const items = await client.request<Testimonials>(
      readItems("testimonials", {
        fields: testimonialFields,
        deep: {
          translations: {
            _filter: {
              languages_code: { _eq: lang },
            },
          },
        },
      }),
    );
    return items.filter(({ translations }) => translations.length > 0);
  },
);

/** Empty when Directus fails: the home page works without them */
export async function getTestimonials(lang: string): Promise<Testimonials> {
  try {
    return await loadTestimonials(lang);
  } catch (error) {
    console.error("Error fetching testimonials", error);
    return [];
  }
}
