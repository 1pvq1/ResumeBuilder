import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { ResumeTranslationHandler } from "./api/translateResume.ts";
import { FixedWindowTranslationLimiter } from "./api/translationLimiter.ts";
import { OpenAICompatibleTranslator } from "./infrastructure/OpenAICompatibleTranslator.ts";

const root = resolve(fileURLToPath(new URL("../dist/", import.meta.url)));
const config = process.env.TRANSLATION_API_URL && process.env.TRANSLATION_MODEL && process.env.TRANSLATION_API_KEY
  ? { url: process.env.TRANSLATION_API_URL, model: process.env.TRANSLATION_MODEL, apiKey: process.env.TRANSLATION_API_KEY }
  : null;
const translation = new ResumeTranslationHandler(
  config ? new OpenAICompatibleTranslator(fetch, config) : null,
  new FixedWindowTranslationLimiter(() => Date.now(), 30, 60_000),
);
const contentTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2",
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

server.listen(Number(process.env.PORT ?? 8787), process.env.HOST ?? "127.0.0.1", () => {
  process.stdout.write(`Resume server listening on ${process.env.HOST ?? "127.0.0.1"}:${process.env.PORT ?? 8787}\n`);
});
