import { APP_PREFERENCES_STORAGE_KEY } from "../preferences/storage/keys";
import { mergeConcurrentContent } from "./mergeConcurrentContent";
import { readStoredResumeDocuments } from "../../features/resume/infrastructure/resumeDocuments/storage";
import { currentRouteEditLease } from "./editLeaseRegistry";

export const SHARED_KEYS = [
  "resume-documents:v7", "resume-documents:v6", "resume-documents:v5", "resume-documents:v4", "resume-documents:v3", "resume-documents:v2", "resume-documents:v1",
  "blog-posts:v2", "blog-posts:v1", "portfolio-drafts:v1", "showcase-drafts:v1", "platform-content-sync:v1", "platform-content-preferences:v1",
] as const;
export type SharedKey = typeof SHARED_KEYS[number];
type StoredRecord = { revision: number; value: unknown };
type SnapshotResponse = { snapshot: { records: Record<string, StoredRecord> }; setting: { mode: string; directory: string }; commitWarning: string | null };

export interface SharedContentTransport {
  get(): Promise<SnapshotResponse>;
  put(key: string, value: unknown, expectedRevision: number, lease?: { resource: string; clientId?: string; token?: string } | null): Promise<StoredRecord>;
  migrate(entries: Record<string, unknown>, resolutions?: Record<string, string>): Promise<{ conflicts: string[]; imported: string[] }>;
  transact(updates: Array<{ key: string; value: unknown; expectedRevision: number }>): Promise<Record<string, StoredRecord>>;
}
export class SharedWriteConflict extends Error {}
export class SharedLeaseConflict extends Error {}
export interface SharedContentEnvironment {
  createEventStream(url: string): EventSource | null;
  emit(name: string, detail?: unknown): void;
}

export class BrowserSharedContentEnvironment implements SharedContentEnvironment {
  createEventStream(url: string) { return new EventSource(url); }
  emit(name: string, detail?: unknown) { window.dispatchEvent(new CustomEvent(name, { detail })); }
}

export class HttpSharedContentTransport implements SharedContentTransport {
  private readonly fetcher: typeof fetch;
  constructor(fetcher: typeof fetch) { this.fetcher = fetcher; }
  async get() { return this.request<SnapshotResponse>("/api/content/snapshot"); }
  async put(key: string, value: unknown, expectedRevision: number, lease?: { resource: string; clientId?: string; token?: string } | null) { return (await this.request<{ record: StoredRecord }>("/api/content/record", { method: "PUT", body: JSON.stringify({ key, value, expectedRevision, lease }) })).record; }
  async migrate(entries: Record<string, unknown>, resolutions: Record<string, string> = {}) { return this.request<{ conflicts: string[]; imported: string[] }>("/api/content/migrate", { method: "POST", body: JSON.stringify({ entries, resolutions }) }, [409]); }
  async transact(updates: Array<{ key: string; value: unknown; expectedRevision: number }>) { return (await this.request<{ records: Record<string, StoredRecord> }>("/api/content/transaction", { method: "POST", body: JSON.stringify({ updates }) })).records; }
  private async request<T>(path: string, init?: RequestInit, allowed: number[] = []): Promise<T> {
    const response = await this.fetcher(path, { ...init, headers: { "Content-Type": "application/json" } });
    if (!response.ok && !allowed.includes(response.status)) {
      const message = (await response.json() as { error?: string }).error ?? `HTTP ${response.status}`;
      throw response.status === 409 ? new SharedWriteConflict(message) : response.status === 423 ? new SharedLeaseConflict(message) : new Error(message);
    }
    return response.json() as Promise<T>;
  }
}

export class SharedContentClient {
  private readonly transport: SharedContentTransport;
  private readonly legacy: Storage;
  private readonly onConflict: (key: string) => Promise<"keep-existing" | "replace" | "keep-both">;
  private readonly environment: SharedContentEnvironment;
  private records: Record<string, StoredRecord> = {};
  private pending = new Map<string, Promise<void>>();
  private errors = new Map<string, Error>();
  private ready = false;
  private events?: EventSource;
  private storagePort?: Storage;
  private migrationWarning: string | null = null;
  private migrationRetrying = false;

  constructor(transport: SharedContentTransport, legacy: Storage, onConflict: (key: string) => Promise<"keep-existing" | "replace" | "keep-both">, environment: SharedContentEnvironment) {
    this.transport = transport;
    this.legacy = legacy;
    this.onConflict = onConflict;
    this.environment = environment;
  }

  async initialize(migrateLegacy = true) {
    const snapshot = await this.transport.get();
    this.records = snapshot.snapshot.records;
    const entries = migrateLegacy ? await this.readLegacy() : {};
    try { await this.migrateEntries(entries); }
    catch (error) {
      if (!(error instanceof SharedLeaseConflict)) throw error;
      this.setMigrationWarning(error.message);
    }
    this.ready = true;
    const stream = this.environment.createEventStream("/api/content/events");
    if (stream) {
      this.events = stream;
      this.events.onmessage = (event) => {
        try {
          const change = JSON.parse(event.data) as { type: string; key?: string; owner?: string | null };
          if (change.type === "record" || change.type === "snapshot") void this.refresh(change.key).catch(() => undefined);
          if (change.type === "lease" && !change.owner && this.migrationWarning && !this.migrationRetrying) void this.retryMigration();
        } catch { /* Ignore malformed event. */ }
      };
    }
  }

  getMigrationWarning() { return this.migrationWarning; }

  async retryMigration() {
    if (this.migrationRetrying) return;
    this.migrationRetrying = true;
    try {
      await this.migrateEntries(await this.readLegacy());
      this.setMigrationWarning(null);
      await this.refresh();
    } catch (error) { this.setMigrationWarning((error as Error).message); }
    finally { this.migrationRetrying = false; }
  }

  private setMigrationWarning(message: string | null) {
    this.migrationWarning = message;
    this.environment.emit("shared-content-migration-status", message);
  }

  private async migrateEntries(entries: Record<string, unknown>) {
    if (Object.keys(entries).length) {
      let result = await this.transport.migrate(entries);
      if (result.conflicts.length) {
        const resolutions: Record<string, string> = {};
        for (const key of result.conflicts) resolutions[key] = await this.onConflict(key);
        result = await this.transport.migrate(entries, resolutions);
        if (result.conflicts.length) throw new Error("Content migration could not be completed.");
      }
      this.records = (await this.transport.get()).snapshot.records;
      if (Object.hasOwn(entries, "platform-content-preferences:v1")) this.legacy.setItem("shared-content-preferences-migrated:v1", "1");
      const markerEntries = { ...entries };
      delete markerEntries["platform-content-preferences:v1"];
      this.legacy.setItem("shared-content-migration:v1", JSON.stringify(Object.keys(markerEntries).sort().map((key) => [key, markerEntries[key]])));
    }
  }

  storage(): Storage {
    if (this.storagePort) return this.storagePort;
    this.storagePort = {
      length: 0,
      key: (index: number) => Object.keys(this.records)[index] ?? null,
      getItem: (key: string) => { const value = this.records[key]?.value; return value === undefined ? null : JSON.stringify(value); },
      setItem: (key: string, value: string) => { this.set(key, value); },
      removeItem(key: string) { if (!SHARED_KEYS.includes(key as SharedKey)) return; /* Legacy keys remain for recovery. */ },
      clear() { throw new Error("Shared content cannot be cleared from browser storage."); },
    };
    Object.defineProperty(this.storagePort, "length", { get: () => Object.keys(this.records).length });
    return this.storagePort;
  }

  async flush(key?: string) {
    const work = key ? [this.pending.get(key)] : [...this.pending.values()];
    await Promise.all(work.filter((item): item is Promise<void> => !!item));
    const error = key ? this.errors.get(key) : [...this.errors.values()][0];
    if (error) throw error;
  }

  async transaction(changes: Record<string, unknown>) {
    for (const key of Object.keys(changes)) await this.flush(key);
    const updates = Object.entries(changes).map(([key, value]) => ({ key, value, expectedRevision: this.records[key]?.revision ?? 0 }));
    const records = await this.transport.transact(updates);
    for (const [key, record] of Object.entries(records)) this.records[key] = record;
    this.environment.emit("platform-workspace:storage");
  }

  async reload() {
    await this.refresh();
    this.environment.emit("shared-content-handoff");
  }

  getRevision(key: string) { return this.records[key]?.revision ?? 0; }
  getError(key: string) { return this.errors.get(key) ?? null; }
  close() { this.events?.close(); }

  private set(key: string, serialized: string) {
    if (!this.ready) throw new Error("Shared content has not loaded.");
    if (!SHARED_KEYS.includes(key as SharedKey)) throw new Error(`Unrecognized shared content key: ${key}`);
    const value = JSON.parse(serialized) as unknown;
    const previousRecord = this.records[key];
    this.records[key] = { revision: previousRecord?.revision ?? 0, value };
    const previous = this.pending.get(key) ?? Promise.resolve();
    const next = previous.catch(() => undefined).then(async () => {
      const revision = this.records[key]?.revision ?? 0;
      try {
        let record: StoredRecord;
        const lease = key === "resume-documents:v7" || key === "blog-posts:v2" ? currentRouteEditLease() : null;
        try { record = await this.transport.put(key, value, revision, lease); }
        catch (error) {
          if (!(error instanceof SharedWriteConflict)) throw error;
          const remote = (await this.transport.get()).snapshot.records[key];
          const merged = mergeConcurrentContent(key, previousRecord?.value, value, remote?.value);
          if (merged === null) throw error;
          record = await this.transport.put(key, merged, remote?.revision ?? 0, lease);
        }
        this.records[key] = record;
        this.errors.delete(key);
      } catch (error) { this.errors.set(key, error as Error); await this.refresh(key); throw error; }
    });
    this.pending.set(key, next);
    void next.catch(() => undefined);
  }

  private async refresh(key?: string) {
    if (key && this.pending.has(key)) await this.pending.get(key)?.catch(() => undefined);
    const snapshot = await this.transport.get();
    if (key) { if (snapshot.snapshot.records[key]) this.records[key] = snapshot.snapshot.records[key]; }
    else this.records = snapshot.snapshot.records;
    this.environment.emit("shared-content-record", key ?? null);
    this.environment.emit("storage");
  }

  private async readLegacy() {
    const entries: Record<string, unknown> = {};
    for (const key of SHARED_KEYS) {
      const serialized = this.legacy.getItem(key);
      if (!serialized) continue;
      try { entries[key] = JSON.parse(serialized) as unknown; } catch { /* Existing storage reader also ignores malformed payloads. */ }
    }
    if (SHARED_KEYS.slice(0, 7).some((key) => Object.hasOwn(entries, key))) {
      const documents = readStoredResumeDocuments(this.legacy);
      for (const key of SHARED_KEYS.slice(0, 7)) delete entries[key];
      if (documents.length) entries["resume-documents:v7"] = { version: 7, documents };
    }
    if (entries["blog-posts:v1"] && !entries["blog-posts:v2"]) {
      const [{ BlogMarkdownDocumentParser }, { BlogPostPolicy }, { migrateLegacyBlog }] = await Promise.all([
        import("../../features/blog/domain/blogMarkdownDocumentParser"),
        import("../../features/blog/domain/blogPostPolicy"),
        import("./migrateLegacyBlog"),
      ]);
      const migrated = migrateLegacyBlog(entries["blog-posts:v1"], new BlogMarkdownDocumentParser(new BlogPostPolicy([])));
      if (migrated) { delete entries["blog-posts:v1"]; entries["blog-posts:v2"] = migrated; }
    }
    const rawPreferences = this.legacy.getItem(APP_PREFERENCES_STORAGE_KEY);
    if (rawPreferences && this.legacy.getItem("shared-content-preferences-migrated:v1") !== "1") {
      try {
        const preferences = JSON.parse(rawPreferences) as Record<string, unknown>;
        entries["platform-content-preferences:v1"] = { version: 1, homeContent: (preferences.home as { content?: unknown } | undefined)?.content, identity: preferences.identity, blogContentManifestPath: preferences.blogContentManifestPath, portfolioContentManifestPath: preferences.portfolioContentManifestPath, showcaseContentManifestPath: preferences.showcaseContentManifestPath };
      } catch { /* Ignore malformed legacy preferences. */ }
    }
    const fingerprint = JSON.stringify(Object.keys(entries).sort().map((key) => [key, entries[key]]));
    if (this.legacy.getItem("shared-content-migration:v1") === fingerprint) return {};
    return entries;
  }
}

let singleton: SharedContentClient | null = null;
export function getSharedContentClient() { return singleton; }
export function getSharedContentStorage(): Storage | undefined { return singleton?.storage(); }
export async function startSharedContentClient() {
  const client = new SharedContentClient(new HttpSharedContentTransport(window.fetch.bind(window)), window.localStorage, async (key) => {
    const choice = window.prompt(`Different saved content exists for ${key}. Enter 1 to keep existing, 2 to replace, or 3 to keep both.`, "1");
    return choice === "2" ? "replace" : choice === "3" ? "keep-both" : "keep-existing";
  }, new BrowserSharedContentEnvironment());
  await client.initialize(new URLSearchParams(window.location.search).get("pdfExport") !== "1");
  singleton = client;
  return client;
}
