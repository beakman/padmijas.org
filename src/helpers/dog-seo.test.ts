import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getDogSeo } from "./dog-seo.ts";

const NOW = new Date("2026-12-13T10:00:00Z");
const AMANDA = {
  name: "Amanda",
  gender: "female",
  size: "m",
  status: "published",
  birth_date: "2017-01-06",
};

describe("getDogSeo", () => {
  it("describes the dog and says where it is", () => {
    const { title, description } = getDogSeo(AMANDA, "es", NOW);
    assert.equal(title, "Amanda, perra en adopción en Mijas (Málaga) | PAD");
    assert.equal(
      description,
      "Amanda es una perra de 9 años y tamaño mediano. Busca familia en PAD, la protectora de Mijas Costa (Málaga). Conócela y descubre cómo adoptar.",
    );
  });

  it("uses the language of the page", () => {
    const { title, description } = getDogSeo(AMANDA, "en", NOW);
    assert.equal(
      title,
      "Amanda, dog for adoption in Mijas (Málaga), Spain | PAD",
    );
    assert.match(description, /^Amanda is a medium female dog aged 9 years,/);
  });

  it("tells when the dog is reserved or adopted", () => {
    const archie = { ...AMANDA, name: "Archie", gender: "male" };
    assert.match(
      getDogSeo({ ...archie, status: "reserved" }, "es", NOW).description,
      /Ahora está reservado en PAD.*Conócelo/,
    );
    assert.match(
      getDogSeo({ ...archie, status: "adopted" }, "es", NOW).title,
      /perro adoptado/,
    );
  });

  it("reads well without the age or the size", () => {
    const unknown = { ...AMANDA, birth_date: null, size: "?" };
    assert.match(getDogSeo(unknown, "es").description, /es una perra\. Busca/);
    assert.match(getDogSeo(unknown, "en").description, /is a female dog, look/);
    assert.match(
      getDogSeo({ ...unknown, size: "xl" }, "en").description,
      /is an extra large female dog,/,
    );
  });

  it("never mentions the breed or the health of the dog", () => {
    const fullDog = { ...AMANDA, breeds: ["Podenco"], vaccinated: false };
    assert.deepEqual(
      getDogSeo(fullDog, "es", NOW),
      getDogSeo(AMANDA, "es", NOW),
    );
  });
});
