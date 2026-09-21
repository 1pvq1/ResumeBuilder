import { test } from "node:test";
import { strict as assert } from "node:assert";
import { ResumeTranslationHandler, validateTranslationResponse } from "./api/translateResume.ts";
import { OpenAICompatibleTranslator } from "./infrastructure/OpenAICompatibleTranslator.ts";
import { FixedWindowTranslationLimiter } from "./api/translationLimiter.ts";

const unlimited = { allow: () => true };

test("server accepts only a complete segment map", () => {
  const request = { sourceLocale: "en", targetLocale: "zh", segments: { "about.title": "Engineer" } };
  assert.doesNotThrow(() => validateTranslationResponse(request, { segments: { "about.title": "工程师" } }));
  assert.throws(() => validateTranslationResponse(request, { segments: {} }), /incomplete/);
  assert.throws(() => validateTranslationResponse(request, { segments: { "about.title": "", extra: "x" } }), /incomplete/);
});

test("provider adapter keeps credentials in server request and parses the selected response", async () => {
  const requests = [];
  const fetcher = async (url, options) => {
    requests.push({ url, options });
    return new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify({ segments: { "about.title": "工程师" } }) } }] }), { status: 200 });
  };
  const adapter = new OpenAICompatibleTranslator(fetcher, { url: "https://provider.example/v1/chat/completions", model: "test-model", apiKey: "server-secret" });
  const result = await adapter.translate({ sourceLocale: "en", targetLocale: "zh", segments: { "about.title": "Engineer" } });
  assert.deepEqual(result, { segments: { "about.title": "工程师" } });
  assert.equal(requests[0].options.headers.Authorization, "Bearer server-secret");
  assert.equal(JSON.parse(requests[0].options.body).model, "test-model");
});

test("provider adapter rejects remote plain HTTP before sending credentials", () => {
  assert.throws(() => new OpenAICompatibleTranslator(fetch, { url: "http://provider.example/v1/chat/completions", model: "test", apiKey: "secret" }), /HTTPS/);
});

test("provider adapter accepts a fenced JSON response", async () => {
  const fetcher = async () => new Response(JSON.stringify({ choices: [{ message: { content: "```json\n{\"segments\":{\"about.title\":\"工程师\"}}\n```" } }] }), { status: 200 });
  const adapter = new OpenAICompatibleTranslator(fetcher, { url: "https://provider.example/v1/chat/completions", model: "test", apiKey: "secret" });
  const result = await adapter.translate({ sourceLocale: "en", targetLocale: "zh", segments: { "about.title": "Engineer" } });
  assert.equal(result.segments["about.title"], "工程师");
});

function fakeResponse() {
  return {
    status: 0,
    body: "",
    writableEnded: false,
    on() { return this; },
    writeHead(status) { this.status = status; return this; },
    end(body = "") { this.body = body; this.writableEnded = true; return this; },
  };
}

function fakeRequest(body, method = "POST") {
  return {
    method,
    async *[Symbol.asyncIterator]() { yield Buffer.from(body); },
  };
}

test("endpoint rejects invalid input and unavailable provider without calling translation", async () => {
  const unavailable = fakeResponse();
  await new ResumeTranslationHandler(null, unlimited).handle(fakeRequest("{}"), unavailable);
  assert.equal(unavailable.status, 503);

  let calls = 0;
  const handler = new ResumeTranslationHandler({ async translate() { calls++; return { segments: {} }; } }, unlimited);
  const invalid = fakeResponse();
  await handler.handle(fakeRequest(JSON.stringify({ sourceLocale: "en", targetLocale: "en", segments: {} })), invalid);
  assert.equal(invalid.status, 400);
  assert.equal(calls, 0);
});

test("endpoint rejects partial provider results", async () => {
  const handler = new ResumeTranslationHandler({ async translate() { return { segments: {} }; } }, unlimited);
  const response = fakeResponse();
  await handler.handle(fakeRequest(JSON.stringify({ sourceLocale: "en", targetLocale: "zh", segments: { "about.title": "Engineer" } })), response);
  assert.equal(response.status, 502);
});

test("endpoint throttles repeated requests before invoking the provider", async () => {
  let calls = 0;
  const limiter = new FixedWindowTranslationLimiter(() => 0, 1, 60_000);
  const handler = new ResumeTranslationHandler({ async translate({ segments }) { calls++; return { segments }; } }, limiter);
  const body = JSON.stringify({ sourceLocale: "en", targetLocale: "zh", segments: { "about.title": "Engineer" } });
  const first = fakeResponse();
  const second = fakeResponse();
  await handler.handle(fakeRequest(body), first);
  await handler.handle(fakeRequest(body), second);
  assert.equal(first.status, 200);
  assert.equal(second.status, 429);
  assert.equal(calls, 1);
});
