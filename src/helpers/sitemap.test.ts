import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { renderSitemap } from "./sitemap.ts";

const SITE = "https://padmijas.org/";

describe("renderSitemap", () => {
  it("lists each language with its translations and date", () => {
    const xml = renderSitemap(
      [
        {
          alternates: { es: "/es/contacto/", en: "/en/contact/" },
          lastModified: "2026-01-02T00:00:00.000Z",
        },
      ],
      SITE,
    );
    assert.equal(xml.match(/<url>/g)?.length, 2);
    assert.equal(xml.match(/hreflang="en"/g)?.length, 2);
    assert.match(xml, /<loc>https:\/\/padmijas\.org\/es\/contacto\/<\/loc>/);
    assert.match(xml, /<lastmod>2026-01-02T00:00:00\.000Z<\/lastmod>/);
  });

  it("does not add translations or dates that do not exist", () => {
    const xml = renderSitemap([{ alternates: { es: "/es/eventos/" } }], SITE);
    assert.ok(!xml.includes("hreflang"));
    assert.ok(!xml.includes("lastmod"));
  });

  it("escapes the addresses", () => {
    const xml = renderSitemap([{ alternates: { es: "/es/a&b/" } }], SITE);
    assert.ok(xml.includes("/es/a&amp;b/"));
  });
});
