import type { IncomingMessage, ServerResponse } from "node:http";
import type { ResumeTextTranslator, ResumeTranslationRequest, ResumeTranslationResponse } from "../../src/domain/resume/translation.ts";
import type { TranslationLimiter } from "./translationLimiter.ts";

const MAX_BODY_BYTES = 100_000;

export function validateTranslationResponse(request: ResumeTranslationRequest, response: ResumeTranslationResponse): void {
  if (!response || !response.segments || typeof response.segments !== "object" || Array.isArray(response.segments)) {
    throw new Error("The translation provider returned an invalid response.");
  }
  const expected = Object.keys(request.segments).sort();
  const actual = Object.keys(response.segments).sort();
  if (JSON.stringify(expected) !== JSON.stringify(actual)
    || actual.some((key) => typeof response.segments[key] !== "string" || !response.segments[key].trim())) {
    throw new Error("The translation provider returned incomplete resume text.");
  }
}

function validateRequest(value: unknown): ResumeTranslationRequest {
  if (!value || typeof value !== "object") throw new Error("Invalid translation request.");
  const candidate = value as Partial<ResumeTranslationRequest>;
  if ((candidate.sourceLocale !== "en" && candidate.sourceLocale !== "zh")
    || (candidate.targetLocale !== "en" && candidate.targetLocale !== "zh")
    || candidate.sourceLocale === candidate.targetLocale
    || !candidate.segments || typeof candidate.segments !== "object" || Array.isArray(candidate.segments)) {
    throw new Error("Invalid translation request.");
  }
  if (Object.entries(candidate.segments).some(([key, text]) => !/^[a-zA-Z0-9.]+$/.test(key)
    || typeof text !== "string" || !text.trim())) {
    throw new Error("Invalid translation segments.");
  }
  return candidate as ResumeTranslationRequest;
}

function sendJson(response: ServerResponse, status: number, body: unknown) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  response.end(JSON.stringify(body));
}

export class ResumeTranslationHandler {
  private readonly translator: ResumeTextTranslator | null;
  private readonly limiter: TranslationLimiter;

  constructor(translator: ResumeTextTranslator | null, limiter: TranslationLimiter) {
    this.translator = translator;
    this.limiter = limiter;
  }

  async handle(request: IncomingMessage, response: ServerResponse): Promise<void> {
    if (request.method !== "POST") {
      sendJson(response, 405, { error: "Method not allowed." });
      return;
    }
    if (!this.translator) {
      sendJson(response, 503, { error: "Translation is not configured on this server." });
      return;
    }
    if (!this.limiter.allow(request.socket?.remoteAddress ?? "unknown")) {
      sendJson(response, 429, { error: "Too many translation requests. Please try again later." });
      return;
    }

    let body = "";
    const controller = new AbortController();
    response.on("close", () => {
      if (!response.writableEnded) controller.abort();
    });
    try {
      for await (const chunk of request) {
        body += chunk.toString();
        if (Buffer.byteLength(body) > MAX_BODY_BYTES) {
          sendJson(response, 413, { error: "Resume text is too large to translate in one request." });
          return;
        }
      }
      const input = validateRequest(JSON.parse(body));
      const result = await this.translator.translate(input, controller.signal);
      validateTranslationResponse(input, result);
      sendJson(response, 200, result);
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error instanceof SyntaxError || (error instanceof Error && error.message.startsWith("Invalid translation"))) {
        sendJson(response, 400, { error: "Invalid translation request." });
        return;
      }
      sendJson(response, 502, { error: error instanceof Error ? error.message : "Translation provider failed." });
    }
  }
}
