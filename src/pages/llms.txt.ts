/*
 * A summary of the site for AI assistants, see https://llmstxt.org. Made on
 * request, so that it always has the dogs that are looking for a home today.
 * */
import type { APIRoute } from "astro";
import { getDogs } from "@/api/dogs";
import { getFaqs } from "@/api/faq";
import { getOpeningHours } from "@/api/globals";
import { getPages } from "@/api/pages";
import { homeCopy } from "@/components/home/copy";
import { SITE_DESCRIPTION } from "@/consts";
import { formatDogFacts } from "@/helpers/dog-facts.ts";
import { getDogPath } from "@/helpers/dog.ts";
import { formatOpeningHours } from "@/helpers/opening-hours.ts";
import { getPageAlternates, PAGE_NAMES, PAGES } from "@/helpers/routes.ts";
import { useTranslations } from "@/i18n";

export const prerender = false;

const t = useTranslations("es");
const toLine = (text: string) => text.replace(/\s+/g, " ").trim();

export const GET: APIRoute = async ({ site }) => {
  const [pages, faqs, openingHours, dogs] = await Promise.all([
    getPages().catch(() => []),
    getFaqs("es").catch(() => []),
    getOpeningHours("es"),
    getDogs({ status: { _in: ["published", "reserved"] } }),
  ]);
  const toLink = (name: string, path: string, text?: string) =>
    `- [${toLine(name)}](${new URL(path, site).href})${text ? `: ${toLine(text)}` : ""}`;

  const getLinks = (lang: string) => [
    ...PAGES.flatMap((alternates, index) => {
      const path = alternates[lang];
      const name = PAGE_NAMES[index][lang];
      return path && name ? [toLink(name, path)] : [];
    }),
    ...pages.flatMap((page) => {
      const translation = page.translations.find(
        ({ languages_code }) => languages_code === lang,
      );
      const path = getPageAlternates(page.translations)[lang];
      return translation && path
        ? [toLink(translation.title, path, translation.description)]
        : [];
    }),
  ];

  const sections = [
    "# PAD Mijas — Protectora de Animales Domésticos",
    `> ${t(SITE_DESCRIPTION)}`,
    [
      "## Datos de la protectora",
      "",
      `- Dirección: ${t(homeCopy.address)}`,
      `- Horario: ${formatOpeningHours("es", "long", openingHours)}`,
      `- Contacto: ${new URL("/es/contacto/", site).href}`,
      "- Idiomas de la web: español e inglés",
    ].join("\n"),
    ["## Páginas", "", ...getLinks("es")].join("\n"),
    ["## Pages in English", "", ...getLinks("en")].join("\n"),
    faqs.length > 0 &&
      [
        "## Preguntas frecuentes",
        ...faqs.flatMap(({ translations: [faq] }) =>
          faq ? [`### ${toLine(faq.question)}`, toLine(faq.answer)] : [],
        ),
      ].join("\n\n"),
    dogs.length > 0 &&
      [
        "## Perros en adopción",
        "",
        ...dogs.map((dog) =>
          toLink(
            dog.name,
            getDogPath(dog.slug, "es"),
            `${formatDogFacts(dog, "es")}${dog.status === "reserved" ? " · Reservado" : ""}`,
          ),
        ),
      ].join("\n"),
  ];

  return new Response(`${sections.filter(Boolean).join("\n\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
