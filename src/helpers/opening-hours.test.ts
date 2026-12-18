import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DEFAULT_OPENING_HOURS,
  fillOpeningHours,
  countOpenDays,
  formatOpeningHours,
  formatOpeningRows,
  formatOpeningSchedule,
  formatOtherSeason,
  getOpeningHoursData,
  getSeason,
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
const ALL_YEAR = { winter: HOURS, summer: HOURS };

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
    const data = getOpeningHoursData(ALL_YEAR);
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
      fillOpeningHours("<b>{{horario}}</b>.", "es", ALL_YEAR),
      `<b>${hours}</b>.`,
    );
    assert.equal(fillOpeningHours("{{ horario }}", "es", ALL_YEAR), hours);
  });

  it("leaves the rest of the texts alone", () => {
    assert.equal(
      fillOpeningHours("De 9:00 a 12:00", "es", ALL_YEAR),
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
    assert.deepEqual(parseOpeningHours(rows), ALL_YEAR);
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
    assert.deepEqual(parseOpeningHours(rows).winter, [
      { from: "Monday", to: "Monday", times: [["09:00", "14:00"]] },
    ]);
  });

  it("separates the hours of winter and summer", () => {
    const rows = [
      row("Monday", "Friday", "09:00", "14:00"),
      { ...row("Monday", "Friday", "15:00", "18:00"), season: "winter" },
      { ...row("Monday", "Friday", "16:00", "19:00"), season: "summer" },
      { ...row("Monday", "Friday", "20:00", "21:00"), season: "verano" },
      row("Saturday", "Sunday", "09:00", "14:00"),
    ];
    assert.deepEqual(parseOpeningHours(rows), DEFAULT_OPENING_HOURS);
  });

  it("uses the hours of the other season when one has none", () => {
    const rows = [
      { ...row("Monday", "Friday", "09:00", "14:00"), season: "summer" },
    ];
    const { winter, summer } = parseOpeningHours(rows);
    assert.deepEqual(winter, summer);
  });
});

describe("seasons", () => {
  const at = (date: string) => new Date(date);

  it("has summer hours from 15 June to 15 September, in the time of Mijas", () => {
    assert.equal(getSeason(at("2026-06-14T21:59:00Z")), "winter");
    assert.equal(getSeason(at("2026-06-14T22:00:00Z")), "summer");
    assert.equal(getSeason(at("2026-09-15T21:59:00Z")), "summer");
    assert.equal(getSeason(at("2026-09-15T22:00:00Z")), "winter");
    assert.equal(getSeason(at("2026-12-13T12:00:00Z")), "winter");
  });

  it("writes both hours in the texts, in both languages", () => {
    assert.equal(
      formatOpeningSchedule("es", DEFAULT_OPENING_HOURS),
      "Lunes a viernes de 9:00 a 14:00 y de 15:00 a 18:00. Sábado y domingo de 9:00 a 14:00. Horario de verano (15 de junio a 15 de septiembre): lunes a viernes de 9:00 a 14:00 y de 16:00 a 19:00. Sábado y domingo de 9:00 a 14:00",
    );
    assert.equal(
      formatOpeningSchedule("en", DEFAULT_OPENING_HOURS),
      "Monday to Friday from 9:00 AM to 2:00 PM and from 3:00 PM to 6:00 PM. Saturday and Sunday from 9:00 AM to 2:00 PM. Summer hours (June 15 to September 15): Monday to Friday from 9:00 AM to 2:00 PM and from 4:00 PM to 7:00 PM. Saturday and Sunday from 9:00 AM to 2:00 PM",
    );
  });

  it("gives search engines the dates of each season, without gaps", () => {
    const getDates = (date: string) => {
      const data = getOpeningHoursData(DEFAULT_OPENING_HOURS, at(date));
      const find = (opens: string) => {
        const item = data.find((hours) => hours.opens === opens) as unknown as {
          validFrom: string;
          validThrough: string;
        };
        return `${item.validFrom} ${item.validThrough}`;
      };
      return { winter: find("15:00"), summer: find("16:00") };
    };
    const YEAR_2027 = {
      winter: "2026-09-16 2027-06-14",
      summer: "2027-06-15 2027-09-15",
    };
    assert.deepEqual(getDates("2026-12-13T12:00:00Z"), YEAR_2027);
    assert.deepEqual(getDates("2027-03-01T12:00:00Z"), YEAR_2027);
    assert.deepEqual(getDates("2027-07-01T12:00:00Z"), {
      winter: "2027-09-16 2028-06-14",
      summer: YEAR_2027.summer,
    });
  });
});

describe("formatOpeningRows", () => {
  it("separates the days from the times", () => {
    assert.deepEqual(formatOpeningRows("es", HOURS), [
      { days: "Lunes a viernes", times: "9:00 a 14:00 y 15:00 a 18:00" },
      { days: "Sábado y domingo", times: "9:00 a 13:30" },
    ]);
  });
});

describe("countOpenDays", () => {
  it("counts each day once", () => {
    assert.equal(countOpenDays(HOURS), 7);
    assert.equal(countOpenDays(WEEKDAYS), 5);
  });
});

describe("formatOtherSeason", () => {
  it("tells the summer hours in winter, and the rest in summer", () => {
    const winterDay = new Date("2026-12-18T12:00:00Z");
    const summerDay = new Date("2026-07-18T12:00:00Z");
    assert.equal(
      formatOtherSeason("es", DEFAULT_OPENING_HOURS, winterDay),
      "Horario de verano (15 de junio a 15 de septiembre): lunes a viernes de 9:00 a 14:00 y de 16:00 a 19:00. Sábado y domingo de 9:00 a 14:00",
    );
    assert.match(
      formatOtherSeason("es", DEFAULT_OPENING_HOURS, summerDay) ?? "",
      /^El resto del año: lunes a viernes de 9:00 a 14:00 y de 15:00 a 18:00/,
    );
  });

  it("says nothing when the hours do not change", () => {
    assert.equal(formatOtherSeason("es", ALL_YEAR), null);
  });
});
