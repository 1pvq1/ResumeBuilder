import { test } from "node:test";
import { strict as assert } from "node:assert";
import type { ResumePdfExportRequest, ResumePdfExporter, ResumePdfFile, ResumePdfFileSaver } from "../domain/resume/pdf";
import { ResumePdfExportService } from "../features/resume/application/ResumePdfExportService";
import { HttpResumePdfGateway } from "../features/resume/infrastructure/HttpResumePdfGateway";

const request = { schemaVersion: 7 } as ResumePdfExportRequest;

test("PDF gateway reads availability and the server-provided UTF-8 filename", async () => {
  const calls: { url: string; options?: RequestInit }[] = [];
  const fetcher = async (url: string | URL | Request, options?: RequestInit) => {
    calls.push({ url: String(url), options });
    if (String(url).endsWith("/status")) {
      return new Response(JSON.stringify({ available: true }), { status: 200 });
    }
    return new Response(new Blob(["pdf"]), {
      status: 200,
      headers: { "Content-Disposition": "attachment; filename*=UTF-8''R%C3%A9sum%C3%A9-zh.pdf" },
    });
  };
  const gateway = new HttpResumePdfGateway(fetcher as typeof fetch, "/api/resume/pdf");

  assert.deepEqual(await gateway.getAvailability(), { available: true });
  const file = await gateway.export(request);

  assert.equal(file.filename, "Résumé-zh.pdf");
  assert.equal(await file.bytes.text(), "pdf");
  assert.equal(calls[1].url, "/api/resume/pdf");
  assert.equal(calls[1].options?.method, "POST");
});

test("PDF gateway exposes a useful server error", async () => {
  const gateway = new HttpResumePdfGateway(
    (async () => new Response(JSON.stringify({ error: "Renderer busy." }), { status: 429 })) as typeof fetch,
    "/api/resume/pdf",
  );
  await assert.rejects(() => gateway.export(request), /Renderer busy/);
});

test("PDF service saves only after a complete export", async () => {
  const saved: ResumePdfFile[] = [];
  const exporter: ResumePdfExporter = {
    async getAvailability() { return { available: true }; },
    async export() { return { bytes: new Blob(["pdf"]), filename: "resume-en.pdf" }; },
  };
  const saver: ResumePdfFileSaver = { save(file) { saved.push(file); } };
  const service = new ResumePdfExportService(exporter, saver);

  await service.download(request);

  assert.equal(saved.length, 1);
  assert.equal(saved[0].filename, "resume-en.pdf");
});

test("PDF service never saves a failed or aborted export", async () => {
  let saveCalls = 0;
  const exporter: ResumePdfExporter = {
    async getAvailability() { return { available: true }; },
    async export() { throw new DOMException("cancelled", "AbortError"); },
  };
  const service = new ResumePdfExportService(exporter, { save() { saveCalls += 1; } });

  await assert.rejects(() => service.download(request), { name: "AbortError" });
  assert.equal(saveCalls, 0);
});

test("PDF service discards a response if cancellation happens before saving", async () => {
  let saveCalls = 0;
  const controller = new AbortController();
  const exporter: ResumePdfExporter = {
    async getAvailability() { return { available: true }; },
    async export() {
      controller.abort();
      return { bytes: new Blob(["pdf"]), filename: "resume-en.pdf" };
    },
  };
  const service = new ResumePdfExportService(exporter, { save() { saveCalls += 1; } });

  await assert.rejects(() => service.download(request, controller.signal), { name: "AbortError" });
  assert.equal(saveCalls, 0);
});
