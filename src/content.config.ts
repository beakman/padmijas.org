/*
 * The pages that are text: the ways to help, how to adopt and the legal
 * pages. One folder per page, with es.md and en.md inside. The slug is the
 * address, so keep it when you change a text.
 */
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const DRAWINGS = [
  "doghouse",
  "dog-happy",
  "dog-sitting-bone",
  "dog-looking",
  "dog-bowl",
  "dog-bone",
  "dog-frame",
  "form-pencil",
  "dog-letter",
] as const;

const pages = defineCollection({
  loader: glob({ pattern: "**/{es,en}.md", base: "./src/content/pages" }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    eyebrow: z.string().optional(),
    description: z.string(),
    /** A drawing beside the title, instead of a photo */
    drawing: z.enum(DRAWINGS).optional(),
    /** Pages of text, like the legal ones, say when they changed */
    updated: z.coerce.date().optional(),
    cta: z.object({ text: z.string(), href: z.string() }).optional(),
  }),
});

export const collections = { pages };
