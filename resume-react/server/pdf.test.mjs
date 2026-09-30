import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  ResumePdfError,
  ResumePdfHandler,
  sanitizeResumePdfFilename,
  validateResumePdfRequest,
} from "./api/exportResumePdf.ts";
import { FixedPdfConcurrencyGate } from "./api/pdfConcurrency.ts";
import { PlaywrightResumePdfRenderer } from "./infrastructure/PlaywrightResumePdfRenderer.ts";

const validRequest = {
  schemaVersion: 7,
  document: {
    id: "resume-1", title: "My Resume", locale: "en", translationGroupId: "resume-1",
    translationBaseline: {}, sourceTemplateId: null, createdAt: "2026-01-01", updatedAt: "2026-01-01", status: "draft",
    targetRole: "Engineer",
    sectionVisibility: { about: true, skills: true, projects: true, experience: true, education: true, certificates: true },
    design: {
      themeId: "cyberpunk", contentWidth: "standard", sectionSpacing: "normal", cardPadding: "normal",
      cardRadius: "medium", iconProvider: "local", tagShape: "pill", tagDensity: "normal",
      tagDisplayMode: "text", tagIconProvider: "local", avatarSize: "md", avatarShape: "ring",
      certificateMedia: { size: "standard", spacing: "normal", fit: "contain", aspect: "natural" },
      sectionAppearanceOverrides: {}, sectionContentLayouts: {},
    },
    about: {
      name: "", englishGivenName: "", englishMiddleName: "", englishFamilyName: "", englishPreferredName: "",
      englishNameStyle: "international", title: "", description: "", email: "", github: "", phone: "", avatar: "",
    },
    footer: { description: "" },
    skills: [], certificates: [], projects: [], experience: [], education: [],
  },
  preferences: { themeId: "cyberpunk", mode: "dark", darkness: 72, cyberpunk: {} },
};
const unlimited = { allow: () => true };

function fakeRequest(body, method = "POST") {
  return {
    method,
    socket: { remoteAddress: "test" },
    async *[Symbol.asyncIterator]() { yield Buffer.from(body); },
  };
}

function fakeResponse() {
  return {
    status: 0,
    headers: {},
    body: Buffer.alloc(0),
    writableEnded: false,
    on() { return this; },
    writeHead(status, headers = {}) { this.status = status; this.headers = headers; return this; },
    end(body = "") { this.body = Buffer.isBuffer(body) ? body : Buffer.from(body); this.writableEnded = true; return this; },
  };
}

test("PDF request validation requires schema v7 and safe appearance values", () => {
  assert.equal(validateResumePdfRequest(validRequest).document.id, "resume-1");
  assert.throws(() => validateResumePdfRequest({ ...validRequest, schemaVersion: 6 }), /Invalid PDF/);
  assert.throws(() => validateResumePdfRequest({ ...validRequest, document: { ...validRequest.document, about: {} } }), /Invalid PDF/);
  assert.throws(() => validateResumePdfRequest({ ...validRequest, preferences: { ...validRequest.preferences, darkness: 200 } }), /appearance/);
  assert.equal(sanitizeResumePdfFilename('  My:/ Resume*  ', "zh"), "My Resume-zh.pdf");
});

test("PDF endpoint returns bytes and a sanitized attachment filename", async () => {
  const renderer = { async isAvailable() { return true; }, async render() { return Uint8Array.from([37, 80, 68, 70]); } };
  const handler = new ResumePdfHandler(renderer, unlimited, new FixedPdfConcurrencyGate(1));
  const response = fakeResponse();

  await handler.handle(fakeRequest(JSON.stringify(validRequest)), response);

  assert.equal(response.status, 200);
  assert.equal(response.headers["Content-Type"], "application/pdf");
  assert.match(response.headers["Content-Disposition"], /My%20Resume-en\.pdf/);
  assert.deepEqual([...response.body], [37, 80, 68, 70]);
});

test("PDF endpoint maps unavailable, timeout, invalid, oversized, and busy requests", async () => {
  const unavailable = new ResumePdfHandler({ async isAvailable() { return false; }, async render() { throw new Error(); } }, unlimited, new FixedPdfConcurrencyGate(1));
  const unavailableResponse = fakeResponse();
  await unavailable.handle(fakeRequest(JSON.stringify(validRequest)), unavailableResponse);
  assert.equal(unavailableResponse.status, 503);

  const timeout = new ResumePdfHandler({ async isAvailable() { return true; }, async render() { throw new ResumePdfError("timeout", "Timed out."); } }, unlimited, new FixedPdfConcurrencyGate(1));
  const timeoutResponse = fakeResponse();
  await timeout.handle(fakeRequest(JSON.stringify(validRequest)), timeoutResponse);
  assert.equal(timeoutResponse.status, 504);

  const invalidResponse = fakeResponse();
  await timeout.handle(fakeRequest("{}"), invalidResponse);
  assert.equal(invalidResponse.status, 400);

  const oversizedResponse = fakeResponse();
  await timeout.handle(fakeRequest("x".repeat(2 * 1024 * 1024 + 1)), oversizedResponse);
  assert.equal(oversizedResponse.status, 413);

  const gate = new FixedPdfConcurrencyGate(1);
  const release = gate.tryAcquire();
  const busy = new ResumePdfHandler({ async isAvailable() { return true; }, async render() { return new Uint8Array(); } }, unlimited, gate);
  const busyResponse = fakeResponse();
  await busy.handle(fakeRequest(JSON.stringify(validRequest)), busyResponse);
  assert.equal(busyResponse.status, 429);
  release();
});

test("PDF status reports renderer availability without throwing", async () => {
  const handler = new ResumePdfHandler({ async isAvailable() { throw new Error("missing"); }, async render() { return new Uint8Array(); } }, unlimited, new FixedPdfConcurrencyGate(1));
  const response = fakeResponse();
  await handler.handleStatus(fakeRequest("", "GET"), response);
  assert.equal(response.status, 200);
  assert.deepEqual(JSON.parse(response.body.toString()), {
    available: false,
    message: "Linked PDF download is unavailable on this server. Use Print instead.",
  });
});

test("PDF endpoint throttles before starting Chromium", async () => {
  let rendererCalls = 0;
  const handler = new ResumePdfHandler({
    async isAvailable() { rendererCalls += 1; return true; },
    async render() { rendererCalls += 1; return new Uint8Array(); },
  }, { allow: () => false }, new FixedPdfConcurrencyGate(1));
  const response = fakeResponse();

  await handler.handle(fakeRequest(JSON.stringify(validRequest)), response);

  assert.equal(response.status, 429);
  assert.equal(rendererCalls, 0);
});

function createRendererHarness({ remoteUrl, pageCount = 2 } = {}) {
  let closed = false;
  let routeHandler;
  let initPayload;
  const page = {
    setDefaultTimeout() {},
    async route(_pattern, handler) { routeHandler = handler; },
    async goto() {
      if (remoteUrl) {
        await routeHandler({
          request: () => ({ url: () => remoteUrl, resourceType: () => "image" }),
          continue: async () => undefined,
          abort: async () => undefined,
        });
      }
    },
    async waitForSelector() {},
    locator() { return { count: async () => pageCount }; },
    async emulateMedia() {},
    async pdf() { return Uint8Array.from([1, 2, 3]); },
  };
  const context = {
    async addInitScript(_callback, payload) { initPayload = payload; },
    async newPage() { return page; },
    async close() { closed = true; },
  };
  const browser = {
    async newContext() { return context; },
    on() {},
    async close() {},
  };
  const launcher = { async launch() { return browser; } };
  const scheduler = { schedule() { return () => undefined; } };
  const renderer = new PlaywrightResumePdfRenderer(launcher, { baseUrl: "http://127.0.0.1:8787", timeoutMs: 1000, maxPages: 20 }, scheduler);
  return { renderer, get closed() { return closed; }, get initPayload() { return initPayload; } };
}

test("Playwright renderer uses shared draft storage, seeds appearance, and closes its context", async () => {
  const harness = createRendererHarness();
  const bytes = await harness.renderer.render(validRequest, new AbortController().signal);
  assert.deepEqual([...bytes], [1, 2, 3]);
  assert.equal(harness.initPayload.documents, undefined);
  assert.equal(harness.initPayload.preferences.themeId, validRequest.preferences.themeId);
  assert.equal(harness.closed, true);
});

test("Playwright renderer rejects remote resources and still closes its context", async () => {
  const harness = createRendererHarness({ remoteUrl: "https://images.example/avatar.png" });
  await assert.rejects(
    () => harness.renderer.render(validRequest, new AbortController().signal),
    (error) => error instanceof ResumePdfError && error.code === "unsupported-resource",
  );
  assert.equal(harness.closed, true);
});
