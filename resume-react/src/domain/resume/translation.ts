import type { ResumeLocale } from "./model";

export interface ResumeTranslationRequest {
  sourceLocale: ResumeLocale;
  targetLocale: ResumeLocale;
  segments: Record<string, string>;
}

export interface ResumeTranslationResponse {
  segments: Record<string, string>;
}

export interface ResumeTextTranslator {
  translate(request: ResumeTranslationRequest, signal?: AbortSignal): Promise<ResumeTranslationResponse>;
}
