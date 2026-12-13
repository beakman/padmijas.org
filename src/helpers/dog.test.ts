import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  formatAge,
  formatBirthMonth,
  getDogPath,
  getDogShareImagePath,
  getShareLinks,
  pickRandom,
} from "./dog.ts";
import { formatDogFacts, getDogFacts } from "./dog-facts.ts";

const NOW = new Date("2026-12-13T10:00:00Z");

describe("formatAge", () => {
  it("does not round up to a birthday that has not arrived", () => {
    assert.equal(formatAge("2023-02-01", "es", NOW), "3 años");
  });

  it("uses months during the first year", () => {
    assert.equal(formatAge("2026-02-01", "es", NOW), "10 meses");
  });

  it("uses the language of the page", () => {
    assert.equal(formatAge("2017-10-01", "en", NOW), "9 years");
    assert.equal(formatAge("2025-11-01", "en", NOW), "1 year");
  });
});

describe("formatBirthMonth", () => {
  it("shows the month and the year", () => {
    assert.equal(formatBirthMonth("2017-10-01", "es"), "octubre de 2017");
    assert.equal(formatBirthMonth("2017-10-01", "en"), "October 2017");
  });
});

describe("getDogPath", () => {
  it("builds the path of the profile in each language", () => {
    assert.equal(getDogPath("chica", "es"), "/es/nuestros-perros/chica/");
    assert.equal(getDogPath("chica", "en"), "/en/our-dogs/chica/");
  });
});

describe("getShareLinks", () => {
  const links = getShareLinks(
    "Adopta a Caña & Co",
    "https://padmijas.org/es/x",
  );

  it("escapes the text and the address", () => {
    const whatsapp = links.find(({ id }) => id === "whatsapp");
    assert.equal(
      new URL(whatsapp?.href ?? "").searchParams.get("text"),
      "Adopta a Caña & Co https://padmijas.org/es/x",
    );
  });

  it("offers every network with an address", () => {
    assert.deepEqual(
      links.map(({ id }) => id),
      ["whatsapp", "facebook", "x", "linkedin", "email"],
    );
    assert.ok(
      links.every(({ href }) => href.includes("padmijas.org%2Fes%2Fx")),
    );
  });

  it("writes the email with %20, mail apps do not read + as a space", () => {
    const email = links.find(({ id }) => id === "email");
    assert.ok(email?.href.startsWith("mailto:?subject=Adopta%20a%20"));
  });
});

describe("pickRandom", () => {
  it("returns different items and leaves the original list alone", () => {
    const items = ["a", "b", "c", "d", "e"];
    const picked = pickRandom(items, 3);
    assert.equal(new Set(picked).size, 3);
    assert.ok(picked.every((item) => items.includes(item)));
    assert.deepEqual(items, ["a", "b", "c", "d", "e"]);
  });

  it("returns everything when there are fewer items than asked", () => {
    assert.deepEqual(pickRandom(["a", "b"], 4).sort(), ["a", "b"]);
  });

  it("can return any item first", () => {
    assert.equal(pickRandom(["a", "b", "c"], 1, () => 0)[0], "a");
    assert.equal(pickRandom(["a", "b", "c"], 1, () => 0.99)[0], "c");
  });
});

describe("getDogShareImagePath", () => {
  it("changes when the dog is updated", () => {
    const before = getDogShareImagePath("amanda", "es", "2026-01-01T00:00:00Z");
    const after = getDogShareImagePath("amanda", "es", "2026-01-02T00:00:00Z");
    assert.equal(before, "/og/es/amanda.jpg?v=1767225600000");
    assert.notEqual(before, after);
  });

  it("works for a dog that was never updated", () => {
    assert.equal(
      getDogShareImagePath("caña", "en", null),
      "/og/en/ca%C3%B1a.jpg?v=0",
    );
  });
});

describe("formatDogFacts", () => {
  it("sums up the dog in the language of the page", () => {
    const dog = { birth_date: "2017-10-01", gender: "female", size: "m" };
    assert.equal(formatDogFacts(dog, "es", NOW), "9 años · Hembra · Mediano");
    assert.equal(formatDogFacts(dog, "en", NOW), "9 years · Female · Medium");
  });

  it("leaves out what is not known", () => {
    const dog = { birth_date: null, gender: "male", size: "?" };
    assert.equal(formatDogFacts(dog, "es", NOW), "Macho");
  });
});

describe("getDogFacts", () => {
  const dog = { birth_date: "2017-10-01", gender: "female", size: "m" };

  it("gives each fact its label in the language of the page", () => {
    assert.deepEqual(getDogFacts(dog, "es", NOW), [
      { label: "Edad", value: "9 años" },
      { label: "Sexo", value: "Hembra" },
      { label: "Tamaño", value: "Mediano" },
    ]);
    assert.deepEqual(
      getDogFacts(dog, "en", NOW).map(({ label }) => label),
      ["Age", "Sex", "Size"],
    );
  });

  it("never mentions the breed or the health of the dog", () => {
    const fullDog = {
      ...dog,
      breed: "Podenco",
      vaccinated: false,
      microchipped: true,
      sterilized: false,
    };
    assert.deepEqual(
      getDogFacts(fullDog, "es", NOW),
      getDogFacts(dog, "es", NOW),
    );
  });

  it("leaves out what is not known", () => {
    assert.deepEqual(
      getDogFacts({ birth_date: null, gender: "male", size: "?" }, "es", NOW),
      [{ label: "Sexo", value: "Macho" }],
    );
  });
});
