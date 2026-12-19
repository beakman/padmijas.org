import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildCalendar,
  formatCategory,
  formatEventDate,
  formatPrice,
  getDirectionsUrl,
  getToday,
  parseWallTime,
  splitEvents,
  toIsoDateTime,
} from "./events.ts";

describe("parseWallTime", () => {
  it("reads the date and time as written", () => {
    assert.deepEqual(parseWallTime("2027-01-24T10:30:00"), {
      year: 2027,
      month: 1,
      day: 24,
      hour: 10,
      minute: 30,
    });
  });
  it("gives null for something that is not a date", () => {
    assert.equal(parseWallTime(""), null);
    assert.equal(parseWallTime("mañana"), null);
  });
});

describe("getToday", () => {
  it("is the day in Mijas, not in UTC", () => {
    // 23:30 UTC on 31 December is already 1 January in Mijas
    assert.equal(getToday(new Date("2026-12-31T23:30:00Z")), "2027-01-01");
  });
});

describe("splitEvents", () => {
  const now = new Date("2026-12-18T12:00:00Z");
  const events = [
    { id: 1, datetime: "2024-10-25T19:00:00" },
    { id: 2, datetime: "2027-02-13T20:30:00" },
    { id: 3, datetime: "2026-12-18T09:00:00" },
    { id: 4, datetime: "2027-01-24T10:00:00" },
    { id: 5, datetime: "2025-05-01T10:00:00" },
    { id: 6, datetime: "" },
  ];
  const { upcoming, past } = splitEvents(events, now);

  it("keeps an event of today as upcoming, and puts the soonest first", () => {
    assert.deepEqual(upcoming.map(({ id }) => id), [3, 4, 2]);
  });
  it("puts the newest past event first", () => {
    assert.deepEqual(past.map(({ id }) => id), [5, 1]);
  });
  it("leaves out events without a date", () => {
    assert.equal(upcoming.length + past.length, 5);
  });
  it("gives two empty lists for no events", () => {
    assert.deepEqual(splitEvents([], now), { upcoming: [], past: [] });
  });
});

describe("formatEventDate", () => {
  it("writes the date in Spanish", () => {
    const date = formatEventDate("2027-01-24T10:00:00", "es");
    assert.equal(date?.long, "Domingo, 24 de enero de 2027, a las 10:00");
    assert.equal(date?.weekday, "domingo");
    assert.equal(date?.dayNumber, "24");
    assert.equal(date?.month, "enero");
    assert.equal(date?.day, "2027-01-24");
  });
  it("writes a short date without the dot of the month", () => {
    assert.equal(formatEventDate("2024-09-25T19:00:00", "es")?.short, "25 sept 2024");
  });
  it("keeps the time as written, whatever the time zone of the server", () => {
    assert.match(formatEventDate("2027-07-01T23:30:00", "es")?.long ?? "", /1 de julio.*23:30$/);
  });
});

describe("toIsoDateTime", () => {
  it("adds the offset of winter and of summer", () => {
    assert.equal(toIsoDateTime("2027-01-24T10:00:00"), "2027-01-24T10:00:00+01:00");
    assert.equal(toIsoDateTime("2027-07-24T10:00:00"), "2027-07-24T10:00:00+02:00");
  });
});

describe("formatPrice", () => {
  it("says the entry is free for 0", () => {
    assert.equal(formatPrice(0, "es"), "Entrada libre");
  });
  it("writes euros without decimals when there are none", () => {
    assert.equal(formatPrice(5, "es")?.replace(/\s/g, " "), "5 €");
    assert.equal(formatPrice(7.5, "es")?.replace(/\s/g, " "), "7,50 €");
  });
  it("gives null when there is no price", () => {
    assert.equal(formatPrice(null, "es"), null);
  });
});

describe("formatCategory", () => {
  it("starts with a capital letter", () => {
    assert.equal(formatCategory("mercadillo"), "Mercadillo");
    assert.equal(formatCategory(undefined), "");
  });
});

describe("getDirectionsUrl", () => {
  it("prefers the link of Directus, then searches for the address", () => {
    assert.equal(getDirectionsUrl("https://maps.app.goo.gl/x", "Calle"), "https://maps.app.goo.gl/x");
    assert.equal(
      getDirectionsUrl("", "Camino el Acebedo 5B"),
      "https://www.google.com/maps/search/?api=1&query=Camino%20el%20Acebedo%205B",
    );
    assert.equal(getDirectionsUrl(null, null), null);
  });
});

describe("buildCalendar", () => {
  const calendar = buildCalendar(
    {
      id: 2,
      datetime: "2027-01-24T10:00:00",
      title: "Mercadillo, solidario; en el refugio",
      description: "Ropa y libros.\nVen con tu perro.",
      address: "Refugio de PAD, Camino el Acebedo 5B, Mijas Costa",
      url: "https://padmijas.org/es/eventos/",
    },
    new Date("2026-12-18T12:00:00.123Z"),
  );

  it("starts at the time in Mijas", () => {
    assert.match(calendar ?? "", /\r\nDTSTART;TZID=Europe\/Madrid:20270124T100000\r\n/);
  });
  it("escapes commas, semicolons and new lines", () => {
    assert.match(calendar ?? "", /SUMMARY:Mercadillo\\, solidario\\; en el refugio/);
    assert.match(calendar ?? "", /DESCRIPTION:Ropa y libros\.\\nVen con tu perro\./);
  });
  it("stamps it in UTC without milliseconds", () => {
    assert.match(calendar ?? "", /DTSTAMP:20261218T120000Z/);
  });
  it("keeps every line within 75 bytes", () => {
    for (const line of (calendar ?? "").split("\r\n")) {
      assert.ok(Buffer.byteLength(line) <= 75, line);
    }
  });
  it("gives null without a date", () => {
    assert.equal(buildCalendar({ id: 1, datetime: "", title: "x", url: "u" }), null);
  });
});
