import type { AlternatePaths } from "./routes.ts";

export interface SitemapPage {
  alternates: AlternatePaths;
  lastModified?: string | Date | null;
}

const escapeXml = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/** Every page in every language, each one with its translations */
export function renderSitemap(pages: SitemapPage[], siteUrl: string) {
  const toUrl = (path: string) => escapeXml(new URL(path, siteUrl).href);

  const urls = pages.flatMap(({ alternates, lastModified }) => {
    const paths = Object.entries(alternates).filter(
      (entry): entry is [string, string] => !!entry[1],
    );
    const links =
      paths.length > 1
        ? paths.map(
            ([lang, path]) =>
              `<xhtml:link rel="alternate" hreflang="${lang}" href="${toUrl(path)}"/>`,
          )
        : [];
    const date = lastModified
      ? `<lastmod>${new Date(lastModified).toISOString()}</lastmod>`
      : "";
    return paths.map(
      ([, path]) =>
        `<url><loc>${toUrl(path)}</loc>${date}${links.join("")}</url>`,
    );
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
  ].join("\n");
}
