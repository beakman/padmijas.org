import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getAlternatePaths, normalizePath } from "./routes.ts";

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
