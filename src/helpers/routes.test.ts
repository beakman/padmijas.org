import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getAlternatePaths,
  getBreadcrumbs,
  getPageAlternates,
  normalizePath,
  PAGE_NAMES,
  PAGES,
} from "./routes.ts";

describe("getAlternatePaths", () => {
  it("finds the page in the other language, whatever its name", () => {
    const contact = { es: "/es/contacto/", en: "/en/contact/" };
    assert.deepEqual(getAlternatePaths("/es/contacto/"), contact);
    assert.deepEqual(getAlternatePaths("/en/contact"), contact);
  });

  it("keeps the dog when the language changes", () => {
    const amanda = {
      es: "/es/nuestros-perros/amanda/",
      en: "/en/our-dogs/amanda/",
    };
    assert.deepEqual(getAlternatePaths("/es/nuestros-perros/amanda"), amanda);
    assert.deepEqual(getAlternatePaths("/en/our-dogs/amanda/"), amanda);
  });

  it("does not make up translations", () => {
    assert.deepEqual(getAlternatePaths("/es/eventos/"), { es: "/es/eventos/" });
    assert.deepEqual(getAlternatePaths("/es/otra/"), {});
  });
});

describe("normalizePath", () => {
  it("always ends with a slash", () => {
    assert.equal(normalizePath("/es/contacto"), "/es/contacto/");
    assert.equal(normalizePath("/es/contacto/"), "/es/contacto/");
  });
});

describe("getPageAlternates", () => {
  it("uses the slug of each language", () => {
    const translations = [
      { languages_code: "es", slug: "horarios" },
      { languages_code: "en", slug: "opening-hours" },
    ];
    assert.deepEqual(getPageAlternates(translations), {
      es: "/es/horarios/",
      en: "/en/opening-hours/",
    });
  });
});

describe("getBreadcrumbs", () => {
  const home = { name: "Inicio", path: "/es/" };

  it("goes through the section of the page", () => {
    assert.deepEqual(
      getBreadcrumbs("/es/nuestros-perros/amanda", "es", "Amanda"),
      [
        home,
        { name: "Nuestros perros", path: "/es/nuestros-perros/" },
        { name: "Amanda", path: "/es/nuestros-perros/amanda/" },
      ],
    );
  });

  it("does not repeat the section itself", () => {
    assert.deepEqual(getBreadcrumbs("/es/", "es", "Portada"), [home]);
    assert.equal(getBreadcrumbs("/en/faq/", "en", "Questions").length, 2);
  });
});

describe("PAGE_NAMES", () => {
  it("has a name for each address", () => {
    assert.deepEqual(
      PAGE_NAMES.map((names) => Object.keys(names)),
      PAGES.map((paths) => Object.keys(paths)),
    );
  });
});
