import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getZoomSize } from "./dog-photo.ts";

describe("getZoomSize", () => {
  it("keeps the size of a photo that fits", () => {
    assert.deepEqual(getZoomSize({ width: 900, height: 1200 }, 1600), {
      width: 900,
      height: 1200,
    });
  });

  it("makes a bigger photo as wide as the limit, with the same shape", () => {
    assert.deepEqual(getZoomSize({ width: 2000, height: 1501 }, 1600), {
      width: 1600,
      height: 1201,
    });
  });

  it("does not limit the height, as Directus only gets the width", () => {
    assert.deepEqual(getZoomSize({ width: 1200, height: 2400 }, 1600), {
      width: 1200,
      height: 2400,
    });
  });
});
