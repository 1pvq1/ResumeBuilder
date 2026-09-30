import type {
  ResumePdfAvailability,
  ResumePdfExporter,
  ResumePdfExportRequest,
  ResumePdfFile,
} from "../../../domain/resume/pdf";

function filenameFromDisposition(value: string | null) {
  const encoded = value?.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
  if (encoded) {
    try {
      return decodeURIComponent(encoded);
    } catch {
      return "resume.pdf";
    }
  }
  return value?.match(/filename="?([^";]+)"?/i)?.[1] ?? "resume.pdf";
}

async function readError(response: Response, fallback: string) {
  const body = await response.json().catch(() => null) as { error?: string } | null;
  return body?.error || fallback;
}

export class HttpResumePdfGateway implements ResumePdfExporter {
  private readonly fetcher: typeof fetch;
  private readonly endpoint: string;

  constructor(fetcher: typeof fetch, endpoint: string) {
    this.fetcher = fetcher;
    this.endpoint = endpoint;
  }

  async getAvailability(signal?: AbortSignal): Promise<ResumePdfAvailability> {
    const response = await this.fetcher(`${this.endpoint}/status`, { signal });
    if (!response.ok) {
      return { available: false, message: await readError(response, "PDF download is unavailable.") };
    }
    return await response.json() as ResumePdfAvailability;
  }

  async export(request: ResumePdfExportRequest, signal?: AbortSignal): Promise<ResumePdfFile> {
    const response = await this.fetcher(this.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
      signal,
    });
    if (!response.ok) {
      throw new Error(await readError(response, `PDF export failed (${response.status}).`));
    }
    return {
      bytes: await response.blob(),
      filename: filenameFromDisposition(response.headers.get("Content-Disposition")),
    };
  }
}
