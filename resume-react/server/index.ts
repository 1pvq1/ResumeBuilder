import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { ResumeTranslationHandler } from "./api/translateResume.ts";
import { ResumePdfHandler } from "./api/exportResumePdf.ts";
import { FixedPdfConcurrencyGate } from "./api/pdfConcurrency.ts";
import { FixedWindowTranslationLimiter } from "./api/translationLimiter.ts";
import { OpenAICompatibleTranslator } from "./infrastructure/OpenAICompatibleTranslator.ts";
import { PlaywrightChromiumLauncher, PlaywrightResumePdfRenderer, SystemPdfTimeoutScheduler } from "./infrastructure/PlaywrightResumePdfRenderer.ts";
import { ProjectContentStore } from "./storage/ProjectContentStore.ts";
import { GitContentCommitter, SpawnGitRunner } from "./storage/GitContentCommitter.ts";
import { ContentEvents, ContentStoreHandler } from "./api/contentStore.ts";
import { EditLeaseHandler, EditLeaseService, MacBrowserLauncher } from "./api/editLeases.ts";
import * as fileSystem from "node:fs/promises";
import { spawn } from "node:child_process";

const root = resolve(fileURLToPath(new URL("../dist/", import.meta.url)));
const port = Number(process.env.PORT ?? 8787);
const host = process.env.HOST ?? "127.0.0.1";
const approvedOrigins = new Set([
  `http://localhost:${port}`,
  `http://127.0.0.1:${port}`,
  ...(process.env.APPROVED_LOCAL_ORIGINS ?? "").split(",").map((value) => value.trim()).filter(Boolean),
]);
const projectRoot = resolve(fileURLToPath(new URL("../../", import.meta.url)));
const contentStore = new ProjectContentStore(projectRoot, fileSystem);
await contentStore.initialize();
const contentEvents = new ContentEvents();
const contentCommitter = new GitContentCommitter(contentStore, new SpawnGitRunner(projectRoot), projectRoot);
const editLeases = new EditLeaseService(contentEvents, () => Date.now(), contentCommitter);
const contentHandler = new ContentStoreHandler(contentStore, contentEvents, contentCommitter, approvedOrigins, editLeases);
const editHandler = new EditLeaseHandler(editLeases, new MacBrowserLauncher(fileSystem.stat, spawn), `http://${host}:${port}`, approvedOrigins);
const config = process.env.TRANSLATION_API_URL && process.env.TRANSLATION_MODEL && process.env.TRANSLATION_API_KEY
  ? { url: process.env.TRANSLATION_API_URL, model: process.env.TRANSLATION_MODEL, apiKey: process.env.TRANSLATION_API_KEY }
  : null;
const translation = new ResumeTranslationHandler(
  config ? new OpenAICompatibleTranslator(fetch, config) : null,
  new FixedWindowTranslationLimiter(() => Date.now(), 30, 60_000),
);
const pdfRenderer = new PlaywrightResumePdfRenderer(
  new PlaywrightChromiumLauncher(),
  {
    baseUrl: process.env.PDF_RENDER_BASE_URL ?? `http://127.0.0.1:${port}`,
    timeoutMs: Number(process.env.PDF_RENDER_TIMEOUT_MS ?? 30_000),
    maxPages: Number(process.env.PDF_RENDER_MAX_PAGES ?? 20),
  },
  new SystemPdfTimeoutScheduler(),
);
const pdf = new ResumePdfHandler(
  pdfRenderer,
  new FixedWindowTranslationLimiter(() => Date.now(), 10, 60_000),
  new FixedPdfConcurrencyGate(Number(process.env.PDF_RENDER_CONCURRENCY ?? 2)),
  (id) => {
    const payload = contentStore.getRecord("resume-documents:v7")?.value as { documents?: Array<{ id: string }> } | undefined;
    return payload?.documents?.find((document) => document.id === id);
  },
);
const contentTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2", ".pdf": "application/pdf",
};

const server = createServer(async (request, response) => {
  let path: string;
  try {
    path = new URL(request.url ?? "/", "http://localhost").pathname;
  } catch {
    response.writeHead(400).end("Invalid request URL.");
    return;
  }
  if (path === "/api/resume/translate") {
    await translation.handle(request, response);
    return;
  }
  if (path === "/api/resume/pdf/status") {
    await pdf.handleStatus(request, response);
    return;
  }
  if (path === "/api/resume/pdf") {
    await pdf.handle(request, response);
    return;
  }
  if (path.startsWith("/api/content/")) {
    await contentHandler.handle(request, response, path);
    return;
  }
  if (path.startsWith("/api/edit/")) {
    await editHandler.handle(request, response, path);
    return;
  }
  if (path.startsWith("/api/")) {
    response.writeHead(404).end();
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405).end();
    return;
  }
  let requested: string;
  try {
    requested = resolve(root, `.${decodeURIComponent(path)}`);
  } catch {
    response.writeHead(400).end("Invalid request path.");
    return;
  }
  if (requested !== root && !requested.startsWith(root + sep)) {
    response.writeHead(403).end();
    return;
  }
  try {
    const metadata = await stat(requested);
    const file = metadata.isFile() ? requested : resolve(root, "index.html");
    if (request.method === "HEAD" && !(await stat(file)).isFile()) throw new Error("Not a file");
    const body = request.method === "HEAD" ? undefined : await readFile(file);
    response.writeHead(200, { "Content-Type": contentTypes[extname(file)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    try {
      const file = resolve(root, "index.html");
      if (request.method === "HEAD" && !(await stat(file)).isFile()) throw new Error("Not a file");
      const body = request.method === "HEAD" ? undefined : await readFile(file);
      response.writeHead(200, { "Content-Type": contentTypes[".html"] });
      response.end(body);
    } catch {
      response.writeHead(404).end("Build the app before starting the production server.");
    }
  }
});

server.listen(port, host, () => {
  process.stdout.write(`Resume server listening on ${host}:${port}\n`);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => {
    contentCommitter.close();
    editLeases.close();
    server.close(() => {
      void pdfRenderer.close().finally(() => process.exit(0));
    });
  });
}
