import type { ResumeTextTranslator, ResumeTranslationRequest, ResumeTranslationResponse } from "../../../domain/resume/translation";

export class HttpTranslationGateway implements ResumeTextTranslator {
  private readonly fetcher: typeof fetch;
  private readonly endpoint: string;

  constructor(fetcher: typeof fetch, endpoint: string) {
    this.fetcher = fetcher;
    this.endpoint = endpoint;
  }

  async translate(request: ResumeTranslationRequest, signal?: AbortSignal): Promise<ResumeTranslationResponse> {
    const response = await this.fetcher(this.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
      signal,
    });
    if (!response.ok) {
      const error = await response.json().catch(() => null) as { error?: string } | null;
      throw new Error(error?.error || `Translation failed (${response.status}).`);
    }
    return await response.json() as ResumeTranslationResponse;
  }
}
