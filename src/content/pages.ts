/*
 * The text pages of src/content/pages: one folder per page, es.md and en.md
 * inside. The folder is the page's key, the same in both languages.
 */
import { getCollection, type CollectionEntry } from "astro:content";
import { marked } from "marked";
import type { AlternatePaths } from "@/helpers/routes.ts";
import { fillOpeningHours } from "@/helpers/opening-hours.ts";
import { OPENING_HOURS } from "@/content/settings";

export interface ContentPage {
  key: string;
  lang: "es" | "en";
  path: string;
  data: CollectionEntry<"pages">["data"];
  body: string;
}

const toPage = (entry: CollectionEntry<"pages">): ContentPage => {
  const [key, file] = (entry.filePath ?? "").split("/").slice(-2);
  const lang = file === "en.md" ? "en" : "es";
  return { key, lang, path: `/${lang}/${entry.data.slug}/`, data: entry.data, body: entry.body ?? "" };
};

export const getContentPages = async () => (await getCollection("pages")).map(toPage);

/** The addresses of a page in each language, for hreflang and the language links */
export const getAlternates = (pages: ContentPage[], key: string): AlternatePaths =>
  Object.fromEntries(pages.filter((page) => page.key === key).map(({ lang, path }) => [lang, path]));

/** The address of a page by its key, such as "casa-de-acogida" */
export const getPagePath = async (key: string, lang: string) =>
  (await getContentPages()).find((page) => page.key === key && page.lang === lang)?.path;

/** "Casa de acogida" becomes "casa-de-acogida", for the anchors of the headings */
const toId = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * The page as HTML, with an id on every heading and the second-level
 * headings for the table of contents. Notes in HTML comments stay out.
 */
export function renderPage({ body, lang }: ContentPage) {
  const markdown = fillOpeningHours(body.replace(/<!--[\s\S]*?-->/g, ""), lang, OPENING_HOURS);
  const sections: Array<{ id: string; text: string }> = [];
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth, text }) {
    const id = toId(text);
    if (depth === 2) sections.push({ id, text });
    return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
  };
  const html = marked.parse(markdown, { renderer, async: false }) as string;
  return { html, sections };
}
