import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { withCache } from "./cache.ts";

/** A clock that the test moves, and a source that answers what it is told */
function setUp(answers: Array<string | Error>) {
  const clock = { now: 0 };
  const calls: string[] = [];
  const errors: unknown[] = [];
  const read = withCache(
    async (key: string) => {
      const answer = answers[calls.length];
      calls.push(key);
      if (answer instanceof Error) throw answer;
      return answer;
    },
    {
      ttl: 1000,
      errorTtl: 100,
      now: () => clock.now,
      onError: (error) => errors.push(error),
    },
  );
  return { clock, calls, errors, read };
}

describe("withCache", () => {
  it("asks once while the copy is fresh, and again afterwards", async () => {
    const { clock, calls, read } = setUp(["old", "new"]);
    assert.equal(await read("a"), "old");
    clock.now = 999;
    assert.equal(await read("a"), "old");
    assert.equal(calls.length, 1);
    clock.now = 1000;
    assert.equal(await read("a"), "new");
  });

  it("keeps a copy for each set of arguments", async () => {
    const { read } = setUp(["spanish", "english"]);
    assert.equal(await read("es"), "spanish");
    assert.equal(await read("en"), "english");
    assert.equal(await read("es"), "spanish");
  });

  it("asks once for visits at the same time", async () => {
    const { calls, read } = setUp(["one", "two"]);
    assert.deepEqual(await Promise.all([read("a"), read("a")]), ["one", "one"]);
    assert.equal(calls.length, 1);
  });

  it("uses the last good copy when the source fails, without insisting", async () => {
    const { clock, calls, errors, read } = setUp([
      "good",
      new Error("down"),
      "back",
    ]);
    await read("a");
    clock.now = 1000;
    assert.equal(await read("a"), "good");
    assert.equal(errors.length, 1);
    clock.now = 1999;
    assert.equal(await read("a"), "good");
    assert.equal(calls.length, 2);
    clock.now = 2000;
    assert.equal(await read("a"), "back");
  });

  it("fails when there is no copy, and tries again after a moment", async () => {
    const { clock, calls, read } = setUp([new Error("down"), "back"]);
    await assert.rejects(read("a"), /down/);
    clock.now = 99;
    await assert.rejects(read("a"), /down/);
    assert.equal(calls.length, 1);
    clock.now = 100;
    assert.equal(await read("a"), "back");
  });
});
