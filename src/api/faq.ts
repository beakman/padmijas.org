/*
 * Helper functions to fetch data from Directus API
 * */
import type { Faqs } from "@/api/types/faq.ts";
import { getDirectusClient } from "@/api/client.ts";
import { withCache } from "@/helpers/cache.ts";
import { readItems } from "@directus/sdk";

const faqFields = ["*", { translations: ["question", "answer"] }] as const;
const client = getDirectusClient();

/** Throws when Directus fails and there is no copy */
export const getFaqs = withCache(async (lang: string): Promise<Faqs> => {
  const items = await client.request<Faqs>(
    readItems("faq", {
      fields: faqFields,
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
});
