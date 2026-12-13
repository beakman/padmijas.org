import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getBirthdayAge } from "./birthday.ts";

describe("getBirthdayAge", () => {
  const noon = new Date("2026-12-15T12:00:00Z");

  it("gives the years that the dog turns on its birthday", () => {
    assert.equal(getBirthdayAge("2024-12-15", noon), 2);
  });

  it("is null any other day", () => {
    assert.equal(getBirthdayAge("2024-12-14", noon), null);
    assert.equal(getBirthdayAge("2024-11-15", noon), null);
  });

  it("does not celebrate the day the dog was born", () => {
    assert.equal(getBirthdayAge("2026-12-15", noon), null);
  });

  it("follows the clock of Spain, not the one of the server", () => {
    // 00:30 of the 15th in Spain, in winter and in summer
    const winter = new Date("2026-12-14T23:30:00Z");
    const summer = new Date("2026-07-14T22:30:00Z");
    assert.equal(getBirthdayAge("2024-12-15", winter), 2);
    assert.equal(getBirthdayAge("2024-07-15", summer), 2);
    assert.equal(getBirthdayAge("2024-12-14", winter), null);
  });

  it("celebrates the 29th of February every year", () => {
    const common = new Date("2027-02-28T12:00:00Z");
    const leap = new Date("2028-02-28T12:00:00Z");
    assert.equal(getBirthdayAge("2024-02-29", common), 3);
    assert.equal(getBirthdayAge("2024-02-29", leap), null);
    assert.equal(
      getBirthdayAge("2024-02-29", new Date("2028-02-29T12:00:00Z")),
      4,
    );
  });

  it("copes with dogs without a date", () => {
    assert.equal(getBirthdayAge(null, noon), null);
    assert.equal(getBirthdayAge("?", noon), null);
  });
});
