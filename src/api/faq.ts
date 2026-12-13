/*
 * Helper functions to fetch data from Directus API
 * */
import type { Faqs } from "@/api/types/faq.ts";
import { getDirectusClient } from "@/api/client.ts";
import { readItems } from "@directus/sdk";

const faqFields = ["*", { translations: ["question", "answer"] }] as const;
const client = getDirectusClient();

export async function getFaqs(lang?: string): Promise<Faqs> {
  try {
    return (await client.request<Faqs>(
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
    )) as Faqs;
  } catch (e) {
    console.error("Error fetching FAQs", e);
    return [];
  }
}
