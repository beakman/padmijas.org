import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildEmail,
  escapeHtml,
  checkFormToken,
  issueFormToken,
  submitContact,
  validateContact,
  type ContactConfig,
} from "./contact.ts";

const config: ContactConfig = {
  brevoApiUrl: "https://brevo.test/send",
  brevoApiKey: "brevo-key",
  recipientEmail: "shelter@example.com",
  bccEmail: "copy@example.com",
  formSecret: "form-secret",
};

const NOW = 1_766_000_000_000;
/** A form shown a minute before it is sent */
const STARTED = issueFormToken("form-secret", NOW - 60_000);

const valid = {
  name: "Ana",
  email: "ana@example.com",
  message: "Quiero adoptar a Chica",
  disclaimer: "on",
  started: STARTED,
};

function form(overrides: Record<string, string | undefined> = {}) {
  const data = new FormData();
  Object.entries({ ...valid, ...overrides }).forEach(([key, value]) => {
    if (value !== undefined) data.append(key, value);
  });
  return data;
}

/** Fake fetch that answers the Brevo call and records it. */
function fakeFetch(brevo: () => Response = () => new Response("{}", { status: 201 })) {
  const calls: { url: string; init: RequestInit }[] = [];
  const fetchFn = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return brevo();
  }) as unknown as typeof fetch;
  return { calls, fetchFn };
}

const send = (data: FormData, fetchFn: typeof fetch, cfg = config, now = NOW) =>
  submitContact(data, cfg, fetchFn, now);

test("escapeHtml neutralises markup and keeps plain text", () => {
  assert.equal(
    escapeHtml(`<a href="x">'&'</a>`),
    "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;",
  );
  assert.equal(escapeHtml("Hola, ¿qué tal?"), "Hola, ¿qué tal?");
});

test("buildEmail escapes the body, keeps line breaks and sets replyTo", () => {
  const email = buildEmail(
    { name: "<b>Ana</b>", email: "ana@example.com", message: "uno\r\n<img src=x>", topic: "", started: "" },
    config,
  );
  assert.ok(!email.htmlContent.includes("<b>"));
  assert.ok(!email.htmlContent.includes("<img"));
  assert.ok(email.htmlContent.includes("uno<br>&lt;img src=x&gt;"));
  assert.deepEqual(email.replyTo, { email: "ana@example.com", name: "<b>Ana</b>" });
  assert.deepEqual(email.bcc, [{ email: "copy@example.com" }]);
});

test("buildEmail omits bcc when it is not configured", () => {
  const email = buildEmail(
    { name: "Ana", email: "ana@example.com", message: "Hola", topic: "", started: "" },
    { ...config, bccEmail: undefined },
  );
  assert.ok(!("bcc" in email));
});

test("validateContact trims values and accepts a valid form", () => {
  const { values, errors } = validateContact(form({ name: "  Ana \n Ruiz " }));
  assert.equal(values.name, "Ana Ruiz");
  assert.deepEqual(errors, []);
});

test("validateContact reports every invalid field", () => {
  const { errors } = validateContact(
    form({ name: " ", email: "no-es-email", message: "a", disclaimer: undefined }),
  );
  assert.deepEqual(errors, ["name", "email", "message", "disclaimer"]);
});

test("validateContact rejects values that are too long", () => {
  const { errors } = validateContact(
    form({ name: "a".repeat(71), message: "a".repeat(5001) }),
  );
  assert.deepEqual(errors, ["name", "message"]);
});

test("the time stamp of the form must be real, not too quick and not too old", () => {
  const token = issueFormToken("form-secret", NOW);
  assert.equal(checkFormToken(token, "form-secret", NOW + 60_000), "ok");
  assert.equal(checkFormToken(token, "form-secret", NOW + 1_000), "too-fast");
  assert.equal(checkFormToken(token, "form-secret", NOW + 25 * 3_600_000), "expired");
  assert.equal(checkFormToken(token, "other-secret", NOW + 60_000), "forged");
  assert.equal(checkFormToken(`${NOW - 600_000}.${token.split(".")[1]}`, "form-secret", NOW), "forged");
  assert.equal(checkFormToken("", "form-secret", NOW), "forged");
  assert.equal(checkFormToken("garbage", "form-secret", NOW), "forged");
});

test("submitContact sends the email", async () => {
  const { calls, fetchFn } = fakeFetch();
  assert.deepEqual(await send(form(), fetchFn), { status: "success" });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, config.brevoApiUrl);
  assert.equal(new Headers(calls[0].init.headers).get("api-key"), "brevo-key");
});

test("submitContact pretends success for bots without calling anything", async () => {
  const { calls, fetchFn } = fakeFetch();
  const result = await send(form({ emai: "bot@spam.test" }), fetchFn);
  assert.equal(result.status, "success");
  assert.equal(calls.length, 0);
});

test("submitContact asks to send again when the time stamp is wrong", async () => {
  const log = console.error;
  console.error = () => {};
  try {
    const quick = fakeFetch();
    const tooFast = await send(form({ started: issueFormToken("form-secret", NOW - 1_000) }), quick.fetchFn);
    assert.equal(tooFast.status, "timing");
    // The real stamp stays, so the next try counts from the first showing
    assert.equal("values" in tooFast && tooFast.values.started.split(".")[0], String(NOW - 1_000));
    assert.equal(quick.calls.length, 0);

    for (const started of [undefined, "made-up", issueFormToken("form-secret", NOW - 2 * 86_400_000)]) {
      const { calls, fetchFn } = fakeFetch();
      const result = await send(form({ started }), fetchFn);
      assert.equal(result.status, "timing");
      // A new stamp, so pressing Send again works
      assert.equal("values" in result && checkFormToken(result.values.started, "form-secret", NOW + 5_000), "ok");
      assert.equal(calls.length, 0);
    }
  } finally {
    console.error = log;
  }
});

test("submitContact keeps what the visitor wrote when something fails", async () => {
  const values = { name: valid.name, email: valid.email, message: valid.message, topic: "", started: STARTED };
  const log = console.error;
  console.error = () => {};
  try {
    const brevoDown = fakeFetch(() => new Response("no", { status: 401 }));
    assert.deepEqual(await send(form(), brevoDown.fetchFn), { status: "error", values });

    const offline = (async () => {
      throw new Error("offline");
    }) as unknown as typeof fetch;
    assert.deepEqual(await send(form(), offline), { status: "error", values });

    const unconfigured = fakeFetch();
    assert.equal(
      (await send(form(), unconfigured.fetchFn, { ...config, brevoApiKey: undefined })).status,
      "error",
    );
    assert.equal(unconfigured.calls.length, 0);
  } finally {
    console.error = log;
  }
});

test("submitContact returns field errors without sending anything", async () => {
  const { calls, fetchFn } = fakeFetch();
  const result = await send(form({ email: "x" }), fetchFn);
  assert.deepEqual(result, {
    status: "invalid",
    errors: ["email"],
    values: { name: valid.name, email: "x", message: valid.message, topic: "", started: STARTED },
  });
  assert.equal(calls.length, 0);
});
test("the topic goes in the subject, and only a known one", () => {
  const known = validateContact(form({ topic: "acogida" })).values;
  assert.equal(known.topic, "acogida");
  const email = buildEmail(known, config);
  assert.ok(email.subject.includes("Casa de acogida"));
  assert.ok(email.htmlContent.includes("<strong>Tema:</strong> Casa de acogida"));
  assert.equal(validateContact(form({ topic: "<script>" })).values.topic, "");
});
