import type { ResumeTextTranslator, ResumeTranslationRequest, ResumeTranslationResponse } from "../../src/domain/resume/translation.ts";

export interface TranslationProviderConfig {
  url: string;
  model: string;
  apiKey: string;
}

export class OpenAICompatibleTranslator implements ResumeTextTranslator {
  private readonly fetcher: typeof fetch;
  private readonly config: TranslationProviderConfig;

  constructor(fetcher: typeof fetch, config: TranslationProviderConfig) {
    const url = new URL(config.url);
    if (url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname))) {
      throw new Error("The translation provider must use HTTPS or a loopback URL.");
    }
    this.fetcher = fetcher;
    this.config = config;
  }

  async translate(request: ResumeTranslationRequest, signal?: AbortSignal): Promise<ResumeTranslationResponse> {
    const timeout = AbortSignal.timeout(60_000);
    const response = await this.fetcher(this.config.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.config.apiKey}`,
      },
      body: JSON.stringify({
        model: this.config.model,
        messages: [
          {
            role: "system",
            content: "Translate resume text from the source language into the target language. Return only JSON with one property named segments, containing exactly the input segment keys and nonempty string values. Preserve proper names, acronyms, technical terms, URLs, code, and Markdown syntax. Do not add facts or change meaning.",
          },
          { role: "user", content: JSON.stringify(request) },
        ],
      }),
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    });
    if (!response.ok) throw new Error(`Translation provider returned ${response.status}.`);
    const payload = await response.json() as { choices?: Array<{ message?: { content?: unknown } }> };
    const content = payload.choices?.[0]?.message?.content;
    if (typeof content !== "string") throw new Error("Translation provider returned no text.");
    try {
      const trimmed = content.trim();
      const json = /^```(?:json)?\s*([\s\S]*?)\s*```$/i.exec(trimmed)?.[1] ?? trimmed;
      return JSON.parse(json) as ResumeTranslationResponse;
    } catch {
      throw new Error("Translation provider returned malformed JSON.");
    }
  }
}
