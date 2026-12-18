import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildEmail,
  escapeHtml,
  isHumanCaptcha,
  submitContact,
  validateContact,
  type ContactConfig,
} from "./contact.ts";

const config: ContactConfig = {
  brevoApiUrl: "https://brevo.test/send",
  brevoApiKey: "brevo-key",
  recipientEmail: "shelter@example.com",
  bccEmail: "copy@example.com",
  recaptchaSecretKey: "captcha-key",
};

const valid = {
  name: "Ana",
  email: "ana@example.com",
  message: "Quiero adoptar a Chica",
  disclaimer: "on",
  "g-recaptcha-response": "token",
};

function form(overrides: Record<string, string | undefined> = {}) {
  const data = new FormData();
  Object.entries({ ...valid, ...overrides }).forEach(([key, value]) => {
    if (value !== undefined) data.append(key, value);
  });
  return data;
}

/** Fake fetch that answers the captcha and Brevo calls and records them. */
function fakeFetch(
  captcha: unknown = { success: true, score: 0.9, action: "submit" },
  brevo: () => Response = () => new Response("{}", { status: 201 }),
) {
  const calls: { url: string; init: RequestInit }[] = [];
  const fetchFn = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return url.includes("siteverify") ? Response.json(captcha) : brevo();
  }) as unknown as typeof fetch;
  return { calls, fetchFn };
}

test("escapeHtml neutralises markup and keeps plain text", () => {
  assert.equal(
    escapeHtml(`<a href="x">'&'</a>`),
    "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;",
  );
  assert.equal(escapeHtml("Hola, ¿qué tal?"), "Hola, ¿qué tal?");
});

test("buildEmail escapes the body, keeps line breaks and sets replyTo", () => {
  const email = buildEmail(
    { name: "<b>Ana</b>", email: "ana@example.com", message: "uno\r\n<img src=x>", topic: "" },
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
    { name: "Ana", email: "ana@example.com", message: "Hola", topic: "" },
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

test("isHumanCaptcha checks success, action and score", () => {
  assert.equal(isHumanCaptcha({ success: true, score: 0.9, action: "submit" }), true);
  assert.equal(isHumanCaptcha({ success: true, score: 0.5, action: "submit" }), true);
  assert.equal(isHumanCaptcha({ success: true, score: 0.1, action: "submit" }), false);
  assert.equal(isHumanCaptcha({ success: true, score: 0.9, action: "login" }), false);
  // Keys without scoring only report success
  assert.equal(isHumanCaptcha({ success: true }), true);
  assert.equal(isHumanCaptcha({ success: false, score: 0.9, action: "submit" }), false);
  assert.equal(isHumanCaptcha(null), false);
});

test("submitContact sends the email", async () => {
  const { calls, fetchFn } = fakeFetch();
  assert.deepEqual(await submitContact(form(), config, fetchFn), { status: "success" });
  assert.equal(calls.length, 2);
  assert.equal(calls[1].url, config.brevoApiUrl);
  assert.equal(new Headers(calls[1].init.headers).get("api-key"), "brevo-key");
});

test("submitContact pretends success for bots without calling anything", async () => {
  const { calls, fetchFn } = fakeFetch();
  const result = await submitContact(form({ emai: "bot@spam.test" }), config, fetchFn);
  assert.equal(result.status, "success");
  assert.equal(calls.length, 0);
});

test("submitContact keeps what the visitor wrote when something fails", async () => {
  const values = { name: valid.name, email: valid.email, message: valid.message, topic: "" };
  const log = console.error;
  console.error = () => {};
  try {
    const lowScore = fakeFetch({ success: true, score: 0.1, action: "submit" });
    assert.deepEqual(await submitContact(form(), config, lowScore.fetchFn), {
      status: "captcha",
      values,
    });
    assert.equal(lowScore.calls.length, 1);

    const brevoDown = fakeFetch(undefined, () => new Response("no", { status: 401 }));
    assert.deepEqual(await submitContact(form(), config, brevoDown.fetchFn), {
      status: "error",
      values,
    });

    const offline = (async () => {
      throw new Error("offline");
    }) as unknown as typeof fetch;
    assert.deepEqual(await submitContact(form(), config, offline), {
      status: "error",
      values,
    });

    const unconfigured = fakeFetch();
    assert.equal(
      (await submitContact(form(), { ...config, brevoApiKey: undefined }, unconfigured.fetchFn)).status,
      "error",
    );
    assert.equal(unconfigured.calls.length, 0);
  } finally {
    console.error = log;
  }
});

test("submitContact returns field errors without spending the captcha", async () => {
  const { calls, fetchFn } = fakeFetch();
  const result = await submitContact(form({ email: "x" }), config, fetchFn);
  assert.deepEqual(result, {
    status: "invalid",
    errors: ["email"],
    values: { name: valid.name, email: "x", message: valid.message, topic: "" },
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
