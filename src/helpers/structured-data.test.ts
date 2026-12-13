import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DEFAULT_OPENING_HOURS } from "./opening-hours.ts";
import {
  getItemList,
  getPageGraph,
  getQuestions,
  serializeJsonLd,
} from "./structured-data.ts";

const PAGE = {
  siteUrl: "https://padmijas.org/",
  path: "/es/contacto/",
  lang: "es",
  title: "Contacto",
  description: "Escríbenos",
  image: "https://padmijas.org/og.png",
};
const SHELTER = {
  socialLinks: ["https://x.com/a"],
  openingHours: DEFAULT_OPENING_HOURS,
};
const getNode = (page: object, type: string) =>
  getPageGraph({ ...PAGE, ...page }, SHELTER)["@graph"].find(
    (node) => node["@type"] === type,
  ) as Record<string, unknown> | undefined;

describe("getPageGraph", () => {
  it("links the page with the shelter", () => {
    const [organization] = getPageGraph(PAGE, SHELTER)["@graph"];
    assert.deepEqual(getNode({}, "WebPage")?.about, {
      "@id": organization["@id"],
    });
    assert.deepEqual((organization as { sameAs: string[] }).sameAs, [
      "https://x.com/a",
    ]);
  });

  it("adds the breadcrumbs only to the inner pages", () => {
    const home = { name: "Inicio", path: "/es/" };
    const contact = { name: "Contacto", path: "/es/contacto/" };
    assert.equal(getNode({ breadcrumbs: [home] }, "BreadcrumbList"), undefined);
    const list = getNode({ breadcrumbs: [home, contact] }, "BreadcrumbList");
    assert.deepEqual((list?.itemListElement as object[])[1], {
      "@type": "ListItem",
      position: 2,
      name: "Contacto",
      item: "https://padmijas.org/es/contacto/",
    });
  });

  it("accepts other kinds of page and their content", () => {
    const mainEntity = getQuestions([{ question: "¿A?", answer: "B" }]);
    const page = getNode({ type: "FAQPage", mainEntity }, "FAQPage");
    assert.deepEqual(page?.mainEntity, mainEntity);
  });
});

describe("getItemList", () => {
  it("uses absolute addresses", () => {
    const list = getItemList([{ name: "A", path: "/es/a/" }], PAGE.siteUrl);
    assert.equal(list.itemListElement[0].url, "https://padmijas.org/es/a/");
  });
});

describe("serializeJsonLd", () => {
  it("cannot close the script tag and keeps the text", () => {
    const data = { text: "</script><script>alert(1)</script>" };
    const json = serializeJsonLd(data);
    assert.ok(!json.includes("<"));
    assert.deepEqual(JSON.parse(json), data);
  });
});
