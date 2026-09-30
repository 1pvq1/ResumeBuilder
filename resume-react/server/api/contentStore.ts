import type { IncomingMessage, ServerResponse } from "node:http";
import { StorageConflict, StorageLeaseConflict, StorageValidationError, type ProjectContentStore } from "../storage/ProjectContentStore.ts";
import type { GitContentCommitter } from "../storage/GitContentCommitter.ts";

export interface ContentEvent { type: string; key?: string; revision?: number; [key: string]: unknown }
export class ContentEvents {
  private listeners = new Set<(event: ContentEvent) => void>();
  publish(event: ContentEvent) { for (const listener of this.listeners) listener(event); }
  subscribe(listener: (event: ContentEvent) => void) { this.listeners.add(listener); return () => this.listeners.delete(listener); }
}

export class ContentStoreHandler {
  private readonly store: ProjectContentStore;
  private readonly events: ContentEvents;
  private readonly committer: GitContentCommitter;
  private readonly leases?: { get(resource: string): { clientId: string } | null; owns(resource: string, clientId: string, token: string): boolean };
  private readonly approvedOrigins: ReadonlySet<string>;
  constructor(store: ProjectContentStore, events: ContentEvents, committer: GitContentCommitter, approvedOrigins: ReadonlySet<string>, leases?: { get(resource: string): { clientId: string } | null; owns(resource: string, clientId: string, token: string): boolean }) { this.store = store; this.events = events; this.committer = committer; this.approvedOrigins = approvedOrigins; this.leases = leases; }
  async handle(request: IncomingMessage, response: ServerResponse, path: string) {
    if (!isApprovedLocalRequest(request, request.method !== "GET", this.approvedOrigins)) { json(response, 403, { error: "Local application origin required." }); return; }
    if (path === "/api/content/events" && request.method === "GET") {
      response.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" });
      response.write(": connected\n\n");
      const unsubscribe = this.events.subscribe((event) => response.write(`data: ${JSON.stringify(event)}\n\n`));
      const heartbeat = setInterval(() => response.write(": keepalive\n\n"), 15_000);
      request.on("close", () => { clearInterval(heartbeat); unsubscribe(); });
      return;
    }
    if (path === "/api/content/snapshot" && request.method === "GET") { json(response, 200, { snapshot: this.store.getSnapshot(), setting: this.store.getSetting(), commitWarning: this.committer.getWarning() }); return; }
    if (path === "/api/content/settings" && request.method === "GET") { json(response, 200, { setting: this.store.getSetting(), commitWarning: this.committer.getWarning() }); return; }
    try {
      const body = await readJson<{ key?: unknown; expectedRevision?: unknown; value?: unknown; entries?: unknown; resolutions?: unknown; setting?: unknown; lease?: unknown; updates?: unknown }>(request);
      if (path === "/api/content/transaction" && request.method === "POST") {
        if (!Array.isArray(body.updates) || !body.updates.every((update) => update && typeof update === "object" && typeof update.key === "string" && typeof update.expectedRevision === "number" && Number.isInteger(update.expectedRevision) && update.expectedRevision >= 0)) throw new StorageValidationError("Invalid content transaction.");
        const updates = body.updates as Array<{ key: string; value: unknown; expectedRevision: number; lease?: unknown }>;
        if (updates.some((update) => !this.writeAllowed(update.key, update.value, update.lease))) { json(response, 423, { error: "One of these records is open in another browser." }); return; }
        const records = await this.store.putMany(updates);
        this.committer.schedule();
        for (const [key, record] of Object.entries(records)) this.events.publish({ type: "record", key, revision: record.revision });
        json(response, 200, { records }); return;
      }
      if (path === "/api/content/record" && request.method === "PUT") {
        if (typeof body.key !== "string" || typeof body.expectedRevision !== "number" || !Number.isInteger(body.expectedRevision) || body.expectedRevision < 0) throw new StorageValidationError("Invalid record update.");
        if (!this.writeAllowed(body.key, body.value, body.lease)) { json(response, 423, { error: "This content is open for editing in another browser. Reload before saving." }); return; }
        const record = await this.store.put(body.key, body.value, body.expectedRevision);
        this.committer.schedule();
        this.events.publish({ type: "record", key: body.key, revision: record.revision });
        json(response, 200, { record }); return;
      }
      if (path === "/api/content/migrate" && request.method === "POST") {
        if (!body.entries || typeof body.entries !== "object" || Array.isArray(body.entries)) throw new StorageValidationError("Invalid migration.");
        const result = await this.store.migrate(body.entries as Record<string, unknown>, body.resolutions as Record<string, "keep-existing" | "replace" | "keep-both"> | undefined,
          (key, previous, next) => changedEditorResources(key, previous, next).every((resource) => !this.leases?.get(resource)));
        if (result.imported.length) { this.committer.schedule(); this.events.publish({ type: "snapshot" }); }
        json(response, result.conflicts.length ? 409 : 200, result); return;
      }
      if (path === "/api/content/settings" && request.method === "PUT") {
        const setting = await this.store.changeSetting(body.setting as import("../storage/ProjectContentStore.ts").StorageSetting);
        this.committer.schedule();
        this.events.publish({ type: "settings", setting });
        json(response, 200, { setting }); return;
      }
      if (path === "/api/content/commit" && request.method === "POST") {
        await this.committer.commit();
        json(response, this.committer.getWarning() ? 500 : 200, { warning: this.committer.getWarning() }); return;
      }
      json(response, 404, { error: "Unknown content endpoint." });
    } catch (error) {
      if (error instanceof StorageLeaseConflict) json(response, 423, { error: error.message });
      else if (error instanceof StorageConflict) json(response, 409, { error: error.message, revision: error.revision });
      else if (error instanceof StorageValidationError || error instanceof SyntaxError) json(response, 400, { error: error.message });
      else if ((error as Error).message === "Request too large.") json(response, 413, { error: "Request too large." });
      else { console.error(error); json(response, 500, { error: "Content operation failed." }); }
    }
  }

  private writeAllowed(key: string, value: unknown, credentials: unknown) {
    if (!this.leases) return true;
    const lease = credentials && typeof credentials === "object" ? credentials as { resource?: unknown; clientId?: unknown; token?: unknown } : null;
    if (lease?.resource && (typeof lease.resource !== "string" || typeof lease.clientId !== "string" || typeof lease.token !== "string" || !this.leases.owns(lease.resource, lease.clientId, lease.token))) return false;
    const previous = this.store.getRecord(key)?.value;
    const changedResources = changedEditorResources(key, previous, value);
    return changedResources.every((resource) => {
      const owner = this.leases?.get(resource);
      return !owner || (lease?.resource === resource && this.leases?.owns(resource, String(lease.clientId), String(lease.token)));
    });
  }
}

function changedEditorResources(key: string, previous: unknown, next: unknown) {
  const resourcePrefix = key === "resume-documents:v7" ? "resume" : key === "blog-posts:v2" ? "blog" : null;
  if (!resourcePrefix) return [];
  const rows = (value: unknown) => {
    const object = value && typeof value === "object" ? value as Record<string, unknown> : {};
    const fields = resourcePrefix === "resume" ? ["documents"] : ["created", "overrides"];
    return fields.flatMap((field) => Array.isArray(object[field]) ? object[field] as Array<Record<string, unknown>> : []).filter((item) => item && typeof item.id === "string");
  };
  const old = new Map(rows(previous).map((item) => [String(item.id), item]));
  const current = new Map(rows(next).map((item) => [String(item.id), item]));
  return [...new Set([...old.keys(), ...current.keys()])].filter((id) => JSON.stringify(old.get(id)) !== JSON.stringify(current.get(id))).map((id) => `${resourcePrefix}:${id}`);
}

export function json(response: ServerResponse, status: number, body: unknown) { response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }); response.end(JSON.stringify(body)); }

export function isApprovedLocalRequest(request: IncomingMessage, mutation: boolean, approvedOrigins: ReadonlySet<string>) {
  const host = request.headers.host ?? "";
  if (!/^(localhost|127\.0\.0\.1|\[::1\]):\d+$/.test(host)) return false;
  const remote = request.socket.remoteAddress ?? "";
  if (!(["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(remote))) return false;
  if (!mutation) return true;
  const origin = request.headers.origin;
  if (!origin) return false;
  try {
    const url = new URL(origin);
    return (url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname === "[::1]") && approvedOrigins.has(url.origin);
  } catch { return false; }
}

export async function readJson<T extends object = Record<string, unknown>>(request: IncomingMessage): Promise<T> {
  let text = "";
  for await (const chunk of request) {
    text += chunk.toString();
    if (text.length > 2_000_000) throw new Error("Request too large.");
  }
  const parsed: unknown = JSON.parse(text || "{}");
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new StorageValidationError("Expected an object.");
  return parsed as T;
}
