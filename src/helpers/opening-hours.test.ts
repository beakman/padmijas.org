import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DEFAULT_OPENING_HOURS,
  fillOpeningHours,
  formatOpeningHours,
  getOpeningHoursData,
  parseOpeningHours,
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
      "Lunes a viernes de 9:00 a 14:00 y de 15:00 a 18:00. Sábado y domingo de 9:00 a 13:30",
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
    const hours = formatOpeningHours("es", "long", HOURS);
    assert.equal(
      fillOpeningHours("<b>{{horario}}</b>.", "es", HOURS),
      `<b>${hours}</b>.`,
    );
    assert.equal(fillOpeningHours("{{ horario }}", "es", HOURS), hours);
  });

  it("leaves the rest of the texts alone", () => {
    assert.equal(
      fillOpeningHours("De 9:00 a 12:00", "es", HOURS),
      "De 9:00 a 12:00",
    );
  });
});

describe("parseOpeningHours", () => {
  const row = (from: string, to: string, opens: string, closes: string) => ({
    from,
    to,
    opens,
    closes,
  });

  it("joins the periods of the same days and puts them in order", () => {
    const rows = [
      row("Saturday", "Sunday", "09:00:00", "13:30:00"),
      row("Monday", "Friday", "15:00:00", "18:00:00"),
      row("Monday", "Friday", "09:00", "14:00"),
    ];
    assert.deepEqual(parseOpeningHours(rows), HOURS);
  });

  it("uses the default hours without a good row", () => {
    for (const rows of [undefined, null, [], "Monday", [null], [{}]]) {
      assert.deepEqual(parseOpeningHours(rows), DEFAULT_OPENING_HOURS);
    }
  });

  it("leaves out the wrong rows", () => {
    const good = row("Monday", "Monday", "09:00", "14:00");
    const rows = [
      good,
      row("Lunes", "Friday", "09:00", "14:00"),
      row("Friday", "Monday", "09:00", "14:00"),
      row("Monday", "Friday", "14:00", "09:00"),
      row("Monday", "Friday", "9", "14:00"),
      row("Monday", "Friday", "25:00", "26:00"),
    ];
    assert.deepEqual(parseOpeningHours(rows), [
      { from: "Monday", to: "Monday", times: [["09:00", "14:00"]] },
    ]);
  });
});
