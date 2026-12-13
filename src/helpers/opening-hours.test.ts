import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  fillOpeningHours,
  formatOpeningHours,
  getOpeningHoursData,
  type OpeningHours,
} from "./opening-hours.ts";

const HOURS: OpeningHours[] = [
  {
    from: "Monday",
    to: "Friday",
    times: [
      ["09:00", "14:00"],
      ["15:00", "18:00"],
    ],
  },
  { from: "Saturday", to: "Sunday", times: [["09:00", "13:30"]] },
];
const WEEKDAYS = HOURS.slice(0, 1);

describe("formatOpeningHours", () => {
  it("has a short version for the home page", () => {
    assert.equal(
      formatOpeningHours("es", "short", WEEKDAYS),
      "L-V 9:00 a 14:00 y 15:00 a 18:00",
    );
    assert.equal(
      formatOpeningHours("en", "short", WEEKDAYS),
      "Mon-Fri 9:00 AM to 2:00 PM and 3:00 PM to 6:00 PM",
    );
  });

  it("has a long version for the texts, with every group of days", () => {
    assert.equal(
      formatOpeningHours("es", "long", HOURS),
      "Lunes a viernes de 9:00 a 14:00 y de 15:00 a 18:00. Sábado a domingo de 9:00 a 13:30",
    );
    assert.equal(
      formatOpeningHours("en", "long", WEEKDAYS),
      "Monday to Friday from 9:00 AM to 2:00 PM and from 3:00 PM to 6:00 PM",
    );
  });

  it("writes a single day once", () => {
    const saturday: OpeningHours[] = [
      { from: "Saturday", to: "Saturday", times: [["10:00", "13:00"]] },
    ];
    assert.equal(
      formatOpeningHours("es", "long", saturday),
      "Sábado de 10:00 a 13:00",
    );
  });
});

describe("getOpeningHoursData", () => {
  it("lists every day between the first and the last", () => {
    const data = getOpeningHoursData(HOURS);
    assert.equal(data.length, 3);
    assert.deepEqual(data[2], {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "09:00",
      closes: "13:30",
    });
    assert.equal(data[0].dayOfWeek.length, 5);
  });
});

describe("fillOpeningHours", () => {
  it("replaces the marker of the pages of Directus", () => {
    const hours = formatOpeningHours("es", "long");
    assert.equal(
      fillOpeningHours("<b>{{horario}}</b>.", "es"),
      `<b>${hours}</b>.`,
    );
    assert.equal(fillOpeningHours("{{ horario }}", "es"), hours);
  });

  it("leaves the rest of the texts alone", () => {
    assert.equal(fillOpeningHours("De 9:00 a 12:00", "es"), "De 9:00 a 12:00");
  });
});
