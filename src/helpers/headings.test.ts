import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getHeadingTag } from "./headings.ts";

describe("getHeadingTag", () => {
  it("keeps the order of the levels of Directus", () => {
    assert.equal(getHeadingTag(2, [2, 3, 3]), "h2");
    assert.equal(getHeadingTag(3, [2, 3, 3]), "h3");
  });

  it("starts with h2 when the text only has small headings", () => {
    assert.equal(getHeadingTag(3, [3, 3]), "h2");
  });

  it("leaves no gap between the levels", () => {
    assert.equal(getHeadingTag(4, [2, 4]), "h3");
  });

  it("never uses h1, the title of the page has it", () => {
    assert.equal(getHeadingTag(1, [1, 2]), "h2");
    assert.equal(getHeadingTag(2, [1, 2]), "h3");
  });

  it("shows every level, with h4 as the smallest one", () => {
    const levels = [1, 2, 3, 4, 5, 6];
    assert.deepEqual(
      levels.map((level) => getHeadingTag(level, levels)),
      ["h2", "h3", "h4", "h4", "h4", "h4"],
    );
  });
});
