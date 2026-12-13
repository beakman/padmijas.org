import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getPreferredLang } from "./preferred-lang.ts";

describe("getPreferredLang", () => {
  const cases: Array<[string | null, string]> = [
    ["es-ES,es;q=0.9,en;q=0.8", "es"],
    ["en-GB,en-US;q=0.9,en;q=0.8", "en"],
    // Only the region, without the language on its own
    ["en-GB", "en"],
    ["en-US", "en"],
    ["es-419", "es"],
    ["EN", "en"],
    // The order is that of the weights
    ["en-GB;q=0.8,es;q=0.9", "es"],
    ["fr-FR,fr;q=0.9,es;q=0.5,en;q=0.4", "es"],
    ["es;q=0,en;q=0.1", "en"],
    // Neither of the two languages
    ["de-DE,de;q=0.9", "en"],
    ["ca-ES,ca;q=0.9", "es"],
    // Search engines do not say any language
    [null, "es"],
    ["", "es"],
    ["*", "es"],
  ];

  for (const [header, expected] of cases) {
    it(`sends "${header}" to ${expected}`, () => {
      assert.equal(getPreferredLang(header), expected);
    });
  }
});
