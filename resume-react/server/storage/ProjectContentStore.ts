import { randomUUID } from "node:crypto";
import { mkdir, readFile, realpath, rename, rm, stat, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { legacyContentHasDivergence, mergeLegacyContent, newMergeContext, remapImportedLegacyContent } from "./mergeLegacyContent.ts";
import { validateContentPayload } from "./validateContentPayload.ts";
import { StorageConflict, StorageValidationError } from "./storageErrors.ts";
import { nextContentItemRevisions } from "./contentItemRevisions.ts";
export { StorageConflict, StorageValidationError } from "./storageErrors.ts";

export type StorageMode = "private" | "git-tracked";
export interface StorageSetting { mode: StorageMode; directory: string }
export interface StoredRecord { revision: number; value: unknown; itemRevisions?: Record<string, number> }
export interface ContentSnapshot { version: 1; records: Record<string, StoredRecord> }
export interface StoreConfig { version: 1; storage: StorageSetting }
export interface FileSystemPort {
  mkdir: typeof mkdir; readFile: typeof readFile; realpath: typeof realpath;
  rename: typeof rename; rm: typeof rm; stat: typeof stat; writeFile: typeof writeFile;
}

const emptySnapshot = (): ContentSnapshot => ({ version: 1, records: {} });
const defaultSetting: StorageSetting = { mode: "private", directory: ".resume-builder-data" };
const contentKeys = new Set([
  "resume-documents:v7", "resume-documents:v6", "resume-documents:v5", "resume-documents:v4", "resume-documents:v3", "resume-documents:v2", "resume-documents:v1",
  "blog-posts:v2", "blog-posts:v1", "portfolio-drafts:v1", "showcase-drafts:v1", "platform-content-sync:v1", "platform-content-preferences:v1",
]);

export class ProjectContentStore {
  private readonly projectRoot: string;
  private readonly fs: FileSystemPort;
  private queue: Promise<unknown> = Promise.resolve();
  private setting: StorageSetting = defaultSetting;
  private snapshot: ContentSnapshot = emptySnapshot();

  constructor(projectRoot: string, fs: FileSystemPort) { this.projectRoot = projectRoot; this.fs = fs; }

  async initialize() {
    await this.fs.mkdir(join(this.projectRoot, defaultSetting.directory), { recursive: true });
    const configPath = join(this.projectRoot, defaultSetting.directory, "storage-config.v1.json");
    try {
      const parsed = JSON.parse(await this.fs.readFile(configPath, "utf8")) as StoreConfig;
      if (parsed.version === 1) this.setting = await this.validateSetting(parsed.storage);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
    try {
      const parsed = JSON.parse(await this.fs.readFile(this.dataPath(), "utf8")) as ContentSnapshot;
      if (!isSnapshot(parsed)) throw new StorageValidationError("Invalid content store file.");
      this.snapshot = parsed;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }

  getSetting() { return { ...this.setting }; }
  getSnapshot(): ContentSnapshot { return structuredClone(this.snapshot); }
  getRecord(key: string): StoredRecord | null { return this.snapshot.records[key] ? structuredClone(this.snapshot.records[key]) : null; }
  dataPath() { return join(this.projectRoot, this.setting.directory, "content-store.v1.json"); }

  put(key: string, value: unknown, expectedRevision: number): Promise<StoredRecord> {
    return this.putMany([{ key, value, expectedRevision }]).then((records) => records[key]);
  }

  putMany(updates: Array<{ key: string; value: unknown; expectedRevision: number }>): Promise<Record<string, StoredRecord>> {
    return this.serialized(async () => {
      if (!updates.length || updates.length > 8 || new Set(updates.map((update) => update.key)).size !== updates.length) throw new StorageValidationError("Invalid content transaction.");
      const records = { ...this.snapshot.records };
      const changed: Record<string, StoredRecord> = {};
      for (const { key, value, expectedRevision } of updates) {
        assertKey(key);
        validateContentPayload(key, value);
        if (JSON.stringify(value).length > 2_000_000) throw new StorageValidationError("Content is too large.");
        const current = this.snapshot.records[key];
        if ((current?.revision ?? 0) !== expectedRevision) throw new StorageConflict(current?.revision ?? 0);
        const next: StoredRecord = { revision: expectedRevision + 1, value: structuredClone(value), itemRevisions: nextContentItemRevisions(key, current?.value, value, current?.itemRevisions) };
        records[key] = next;
        changed[key] = next;
      }
      const snapshot: ContentSnapshot = { version: 1, records };
      await this.atomicWrite(this.dataPath(), snapshot);
      this.snapshot = snapshot;
      return structuredClone(changed);
    });
  }

  async migrate(entries: Record<string, unknown>, resolutions: Record<string, "keep-existing" | "replace" | "keep-both"> = {}, canWrite?: (key: string, previous: unknown, next: unknown) => boolean) {
    return this.serialized(async () => {
      const next = structuredClone(this.snapshot);
      const conflicts: string[] = [];
      const imported: string[] = [];
      const mergeContext = newMergeContext();
      const priority = ["resume-documents", "blog-posts", "portfolio-drafts", "showcase-drafts", "platform-content-sync", "platform-content-preferences"];
      for (const [key, value] of Object.entries(entries).sort(([left], [right]) => priority.findIndex((prefix) => left.startsWith(prefix)) - priority.findIndex((prefix) => right.startsWith(prefix)))) {
        assertKey(key);
        validateContentPayload(key, value);
        const existing = next.records[key];
        if (!existing) {
          const remapped = remapImportedLegacyContent(key, value, mergeContext);
          next.records[key] = { revision: 1, value: remapped, itemRevisions: nextContentItemRevisions(key, undefined, remapped) };
          imported.push(key); continue;
        }
        if (JSON.stringify(existing.value) === JSON.stringify(value) || resolutions[key] === "keep-existing") continue;
        if (!legacyContentHasDivergence(key, existing.value, value)) {
          const merged = mergeLegacyContent(key, existing.value, value, mergeContext);
          if (JSON.stringify(merged) !== JSON.stringify(existing.value)) {
            next.records[key] = { revision: existing.revision + 1, value: merged, itemRevisions: nextContentItemRevisions(key, existing.value, merged, existing.itemRevisions) };
            imported.push(key);
          }
          continue;
        }
        if (resolutions[key] === "replace") {
          const remapped = remapImportedLegacyContent(key, value, mergeContext);
          next.records[key] = { revision: existing.revision + 1, value: remapped, itemRevisions: nextContentItemRevisions(key, existing.value, remapped, existing.itemRevisions) }; imported.push(key); continue;
        }
        if (resolutions[key] === "keep-both") {
          const merged = mergeLegacyContent(key, existing.value, value, mergeContext);
          next.records[key] = { revision: existing.revision + 1, value: merged, itemRevisions: nextContentItemRevisions(key, existing.value, merged, existing.itemRevisions) };
          imported.push(key);
          continue;
        }
        conflicts.push(key);
      }
      if (conflicts.length) return { conflicts, imported: [] };
      for (const key of imported) {
        if (canWrite && !canWrite(key, this.snapshot.records[key]?.value, next.records[key].value)) throw new StorageLeaseConflict();
      }
      if (imported.length) { await this.atomicWrite(this.dataPath(), next); this.snapshot = next; }
      return { conflicts, imported };
    });
  }

  async changeSetting(setting: StorageSetting) {
    return this.serialized(async () => {
      const validated = await this.validateSetting(setting);
      if (validated.directory === this.setting.directory && validated.mode === this.setting.mode) return this.getSetting();
      if (validated.directory === this.setting.directory) {
        if (validated.mode === "private") await this.ensurePrivateIgnore(validated.directory);
        if (validated.mode === "git-tracked") await this.atomicWrite(this.dataPath(), this.snapshot);
        await this.atomicWrite(join(this.projectRoot, defaultSetting.directory, "storage-config.v1.json"), { version: 1, storage: validated });
        this.setting = validated;
        return this.getSetting();
      }
      const target = join(this.projectRoot, validated.directory, "content-store.v1.json");
      const configPath = join(this.projectRoot, defaultSetting.directory, "storage-config.v1.json");
      // Never replace a different store in the destination directory.
      try { await this.fs.stat(target); throw new StorageValidationError("The selected directory already has a content store."); }
      catch (error) { if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error; }
      await this.atomicWrite(target, this.snapshot);
      try {
        const copied = JSON.parse(await this.fs.readFile(target, "utf8"));
        if (JSON.stringify(copied) !== JSON.stringify(this.snapshot)) throw new StorageValidationError("Could not verify copied content.");
        if (validated.mode === "private") await this.ensurePrivateIgnore(validated.directory);
        await this.atomicWrite(configPath, { version: 1, storage: validated });
        this.setting = validated;
        return this.getSetting();
      } catch (error) {
        await this.fs.rm(target, { force: true });
        throw error;
      }
    });
  }

  private async validateSetting(setting: StorageSetting): Promise<StorageSetting> {
    if (!setting || (setting.mode !== "private" && setting.mode !== "git-tracked") || typeof setting.directory !== "string") throw new StorageValidationError("Invalid storage setting.");
    if (isAbsolute(setting.directory) || setting.directory.includes("\0")) throw new StorageValidationError("Choose a directory inside this project.");
    const directory = setting.directory.replace(/\\/g, "/").replace(/\/+$/, "");
    const parts = directory.split("/");
    if (!directory || parts.some((part) => !part || part === "." || part === ".." || part === ".git" || part === "node_modules")) throw new StorageValidationError("Unsafe storage directory.");
    const root = await this.fs.realpath(this.projectRoot);
    const candidate = resolve(root, directory);
    if (!inside(root, candidate)) throw new StorageValidationError("Storage must remain inside the project.");
    // Existing parent components must resolve inside the project. This catches symlink escapes.
    let parent = candidate;
    while (parent !== root) {
      try {
        const canonical = await this.fs.realpath(parent);
        if (!inside(root, canonical)) throw new StorageValidationError("Storage path contains an unsafe symlink.");
        break;
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
        parent = dirname(parent);
      }
    }
    return { mode: setting.mode, directory };
  }

  private async atomicWrite(path: string, value: unknown) {
    await this.fs.mkdir(dirname(path), { recursive: true });
    const temporary = `${path}.${randomUUID()}.tmp`;
    try {
      await this.fs.writeFile(temporary, JSON.stringify(value, null, 2) + "\n", { flag: "wx", mode: 0o600 });
      await this.fs.rename(temporary, path);
    } finally { await this.fs.rm(temporary, { force: true }); }
  }

  private async ensurePrivateIgnore(directory: string) {
    if (directory === defaultSetting.directory) return;
    const path = join(this.projectRoot, directory, ".gitignore");
    try {
      const canonical = await this.fs.realpath(path);
      if (!inside(await this.fs.realpath(this.projectRoot), canonical)) throw new StorageValidationError("Unsafe .gitignore symlink.");
      const text = await this.fs.readFile(path, "utf8");
      if (text.split(/\r?\n/).some((line) => line === "content-store.v1.json" || line === "*")) return;
      throw new StorageValidationError("This directory has a .gitignore that does not protect the content store.");
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      await this.fs.writeFile(path, "content-store.v1.json\n", { flag: "wx", mode: 0o600 });
    }
  }

  private serialized<T>(work: () => Promise<T>): Promise<T> {
    const result = this.queue.then(work, work);
    this.queue = result.catch(() => undefined);
    return result;
  }
}

export class StorageLeaseConflict extends Error {
  constructor() { super("This content is open for editing in another browser. Retry migration after the editor closes."); }
}

function inside(root: string, path: string) { return path === root || (relative(root, path) !== ".." && !relative(root, path).startsWith(`..${sep}`)); }
function assertKey(key: string) { if (!contentKeys.has(key)) throw new StorageValidationError("Invalid content key."); }
function isSnapshot(value: unknown): value is ContentSnapshot {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<ContentSnapshot>;
  return candidate.version === 1 && !!candidate.records && typeof candidate.records === "object" && !Array.isArray(candidate.records)
    && Object.entries(candidate.records).every(([key, record]) => contentKeys.has(key) && Number.isInteger(record.revision) && record.revision > 0);
}
