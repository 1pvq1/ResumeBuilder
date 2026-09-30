import type { IncomingMessage, ServerResponse } from "node:http";
import type { ResumePdfExportRequest } from "../../src/domain/resume/pdf.ts";
import type { PdfConcurrencyGate } from "./pdfConcurrency.ts";
import type { TranslationLimiter } from "./translationLimiter.ts";
import { validateResumePdfRequest } from "./validateResumePdfRequest.ts";

export { validateResumePdfRequest } from "./validateResumePdfRequest.ts";

const MAX_BODY_BYTES = 2 * 1024 * 1024;

export type ResumePdfErrorCode = "unavailable" | "timeout" | "unsupported-resource" | "too-many-pages" | "payload-too-large";

export class ResumePdfError extends Error {
  readonly code: ResumePdfErrorCode;

  constructor(code: ResumePdfErrorCode, message: string) {
    super(message);
    this.name = "ResumePdfError";
    this.code = code;
  }
}

export interface ResumePdfRenderer {
  isAvailable(): Promise<boolean>;
  render(request: ResumePdfExportRequest, signal: AbortSignal): Promise<Uint8Array>;
}

export function sanitizeResumePdfFilename(title: string, locale: string) {
  const printableTitle = Array.from(title).filter((character) => {
    const code = character.charCodeAt(0);
    return code > 31 && code !== 127;
  }).join("");
  const basename = printableTitle
    .normalize("NFKC")
    .replace(/[<>:"/\\|?*]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 96) || "resume";
  return `${basename}-${locale}.pdf`;
}

function sendJson(response: ServerResponse, status: number, body: unknown) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  response.end(JSON.stringify(body));
}

async function readRequestBody(request: IncomingMessage) {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.byteLength;
    if (size > MAX_BODY_BYTES) throw new ResumePdfError("payload-too-large", "Resume data is too large to export.");
    chunks.push(buffer);
  }
  return Buffer.concat(chunks).toString("utf8");
}

export class ResumePdfHandler {
  private readonly renderer: ResumePdfRenderer;
  private readonly limiter: TranslationLimiter;
  private readonly concurrency: PdfConcurrencyGate;
  private readonly resolveSavedDocument?: (id: string) => unknown;

  constructor(renderer: ResumePdfRenderer, limiter: TranslationLimiter, concurrency: PdfConcurrencyGate, resolveSavedDocument?: (id: string) => unknown) {
    this.renderer = renderer;
    this.limiter = limiter;
    this.concurrency = concurrency;
    this.resolveSavedDocument = resolveSavedDocument;
  }

  async handleStatus(request: IncomingMessage, response: ServerResponse): Promise<void> {
    if (request.method !== "GET") {
      sendJson(response, 405, { error: "Method not allowed." });
      return;
    }
    const available = await this.renderer.isAvailable().catch(() => false);
    sendJson(response, 200, available
      ? { available: true }
      : { available: false, message: "Linked PDF download is unavailable on this server. Use Print instead." });
  }

  async handle(request: IncomingMessage, response: ServerResponse): Promise<void> {
    if (request.method !== "POST") {
      sendJson(response, 405, { error: "Method not allowed." });
      return;
    }
    if (!this.limiter.allow(request.socket?.remoteAddress ?? "unknown")) {
      sendJson(response, 429, { error: "Too many PDF requests. Please try again later." });
      return;
    }
    const release = this.concurrency.tryAcquire();
    if (!release) {
      sendJson(response, 429, { error: "The PDF renderer is busy. Please try again shortly." });
      return;
    }

    const controller = new AbortController();
    response.on("close", () => {
      if (!response.writableEnded) controller.abort();
    });
    try {
      if (!await this.renderer.isAvailable()) {
        sendJson(response, 503, { error: "Linked PDF download is unavailable on this server. Use Print instead." });
        return;
      }
      const input = validateResumePdfRequest(JSON.parse(await readRequestBody(request)));
      if (this.resolveSavedDocument) {
        const saved = this.resolveSavedDocument(input.document.id);
        if (!saved || JSON.stringify(saved) !== JSON.stringify(input.document)) {
          sendJson(response, 409, { error: "This draft changed in another browser. Reload before downloading PDF." });
          return;
        }
      }
      const bytes = await this.renderer.render(input, controller.signal);
      const filename = sanitizeResumePdfFilename(input.document.title, input.document.locale);
      response.writeHead(200, {
        "Content-Type": "application/pdf",
        "Content-Length": String(bytes.byteLength),
        "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
        "Cache-Control": "no-store",
      });
      response.end(Buffer.from(bytes));
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error instanceof SyntaxError || (error instanceof Error && error.message.startsWith("Invalid PDF"))) {
        sendJson(response, 400, { error: "Invalid PDF export request." });
      } else if (error instanceof ResumePdfError && error.code === "payload-too-large") {
        sendJson(response, 413, { error: error.message });
      } else if (error instanceof ResumePdfError && error.code === "unavailable") {
        sendJson(response, 503, { error: error.message });
      } else if (error instanceof ResumePdfError && error.code === "timeout") {
        sendJson(response, 504, { error: error.message });
      } else if (error instanceof ResumePdfError && error.code === "unsupported-resource") {
        sendJson(response, 400, { error: error.message });
      } else if (error instanceof ResumePdfError && error.code === "too-many-pages") {
        sendJson(response, 400, { error: error.message });
      } else {
        sendJson(response, 502, { error: error instanceof Error ? error.message : "PDF rendering failed." });
      }
    } finally {
      release();
    }
  }
}
