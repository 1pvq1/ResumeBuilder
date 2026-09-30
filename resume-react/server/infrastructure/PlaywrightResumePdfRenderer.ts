import type { Browser, LaunchOptions } from "playwright";
import { chromium } from "playwright";
import type { ResumePdfExportRequest } from "../../src/domain/resume/pdf.ts";
import { ResumePdfError, type ResumePdfRenderer } from "../api/exportResumePdf.ts";

export interface ChromiumLauncher {
  launch(options: LaunchOptions): Promise<Browser>;
}

export interface ResumePdfRendererConfig {
  baseUrl: string;
  timeoutMs: number;
  maxPages: number;
}

export interface PdfTimeoutScheduler {
  schedule(callback: () => void, delayMs: number): () => void;
}

export class SystemPdfTimeoutScheduler implements PdfTimeoutScheduler {
  schedule(callback: () => void, delayMs: number): () => void {
    const timeout = setTimeout(callback, delayMs);
    return () => clearTimeout(timeout);
  }
}

export class PlaywrightChromiumLauncher implements ChromiumLauncher {
  launch(options: LaunchOptions): Promise<Browser> {
    return chromium.launch(options);
  }
}

export class PlaywrightResumePdfRenderer implements ResumePdfRenderer {
  private readonly launcher: ChromiumLauncher;
  private readonly config: ResumePdfRendererConfig;
  private readonly timeoutScheduler: PdfTimeoutScheduler;
  private browserPromise: Promise<Browser> | null = null;

  constructor(launcher: ChromiumLauncher, config: ResumePdfRendererConfig, timeoutScheduler: PdfTimeoutScheduler) {
    this.launcher = launcher;
    this.config = config;
    this.timeoutScheduler = timeoutScheduler;
  }

  async isAvailable(): Promise<boolean> {
    try {
      await this.getBrowser();
      return true;
    } catch {
      return false;
    }
  }

  async render(request: ResumePdfExportRequest, signal: AbortSignal): Promise<Uint8Array> {
    if (signal.aborted) throw new DOMException("PDF export was cancelled.", "AbortError");
    const browser = await this.getBrowser().catch(() => {
      throw new ResumePdfError("unavailable", "Linked PDF download is unavailable because Chromium could not start.");
    });
    if (signal.aborted) throw new DOMException("PDF export was cancelled.", "AbortError");
    const context = await browser.newContext();
    if (signal.aborted) {
      await context.close();
      throw new DOMException("PDF export was cancelled.", "AbortError");
    }
    const blockedResources = new Set<string>();
    const baseOrigin = new URL(this.config.baseUrl).origin;
    let abortExport: () => void = () => undefined;
    const abortPromise = new Promise<never>((_, reject) => {
      abortExport = () => reject(new DOMException("PDF export was cancelled.", "AbortError"));
      signal.addEventListener("abort", abortExport, { once: true });
    });
    let timeoutExport: () => void = () => undefined;
    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutExport = this.timeoutScheduler.schedule(
        () => reject(new ResumePdfError("timeout", "PDF generation took too long. Please try again.")),
        this.config.timeoutMs,
      );
    });

    try {
      await context.addInitScript(({ preferences, preferencesKey }) => {
        localStorage.setItem(preferencesKey, JSON.stringify(preferences));
      }, {
        preferences: request.preferences,
        preferencesKey: "platform-preferences:v2",
      });
      const page = await context.newPage();
      page.setDefaultTimeout(this.config.timeoutMs);
      await page.route("**/*", async (route) => {
        const routedRequest = route.request();
        const url = routedRequest.url();
        const parsed = new URL(url);
        if (parsed.origin === baseOrigin || parsed.protocol === "data:" || parsed.protocol === "blob:") {
          await route.continue();
          return;
        }
        if (routedRequest.resourceType() === "image" || routedRequest.resourceType() === "media") {
          blockedResources.add(url);
        }
        await route.abort("blockedbyclient");
      });
      const render = async () => {
        const path = `/resume/my/${encodeURIComponent(request.document.id)}/print?pdfExport=1`;
        await page.goto(new URL(path, this.config.baseUrl).href, { waitUntil: "domcontentloaded" });
        await page.waitForSelector('[data-pdf-ready="true"]');
        if (blockedResources.size) {
          throw new ResumePdfError("unsupported-resource", "The resume contains remote media that cannot be included safely. Use an uploaded or built-in image and try again.");
        }
        const pageCount = await page.locator(".resume-paper-page").count();
        if (pageCount < 1) throw new Error("The resume did not produce any PDF pages.");
        if (pageCount > this.config.maxPages) {
          throw new ResumePdfError("too-many-pages", `The resume exceeds the ${this.config.maxPages}-page PDF limit.`);
        }
        await page.emulateMedia({ media: "print" });
        return await page.pdf({
          format: "A4",
          preferCSSPageSize: true,
          printBackground: true,
          margin: { top: 0, right: 0, bottom: 0, left: 0 },
        });
      };
      return await Promise.race([render(), abortPromise, timeoutPromise]);
    } finally {
      timeoutExport();
      signal.removeEventListener("abort", abortExport);
      await context.close().catch(() => undefined);
    }
  }

  async close(): Promise<void> {
    const pending = this.browserPromise;
    this.browserPromise = null;
    if (pending) await pending.then((browser) => browser.close()).catch(() => undefined);
  }

  private getBrowser(): Promise<Browser> {
    if (!this.browserPromise) {
      this.browserPromise = this.launcher.launch({ headless: true, timeout: this.config.timeoutMs }).then((browser) => {
        browser.on("disconnected", () => {
          this.browserPromise = null;
        });
        return browser;
      }).catch((error) => {
        this.browserPromise = null;
        throw error;
      });
    }
    return this.browserPromise;
  }
}
