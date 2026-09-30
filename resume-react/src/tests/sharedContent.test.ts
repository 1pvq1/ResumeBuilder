import { test } from "node:test";
import * as assert from "node:assert/strict";
import { mergeConcurrentContent } from "../app/storage/mergeConcurrentContent";
import { migrateLegacyBlog } from "../app/storage/migrateLegacyBlog";
import { BlogMarkdownDocumentParser } from "../features/blog/domain/blogMarkdownDocumentParser";
import { BlogPostPolicy } from "../features/blog/domain/blogPostPolicy";
import { SharedContentClient, SharedLeaseConflict, type SharedContentTransport } from "../app/storage/SharedContentClient";
import { createBlankResumeDocument } from "../features/resume/infrastructure/resumeDocuments/factories";

test("concurrent resume edits to different records merge without discarding either change", () => {
  const base = { version: 7, documents: [{ id: "a", title: "A" }, { id: "b", title: "B" }] };
  const local = { version: 7, documents: [{ id: "a", title: "A updated" }, { id: "b", title: "B" }] };
  const remote = { version: 7, documents: [{ id: "a", title: "A" }, { id: "b", title: "B updated" }] };
  assert.deepEqual(mergeConcurrentContent("resume-documents:v7", base, local, remote), {
    version: 7, documents: [{ id: "a", title: "A updated" }, { id: "b", title: "B updated" }],
  });
});

test("concurrent changes to the same resume reject rather than overwrite", () => {
  const base = { version: 7, documents: [{ id: "a", title: "A" }] };
  const local = { version: 7, documents: [{ id: "a", title: "Local" }] };
  const remote = { version: 7, documents: [{ id: "a", title: "Remote" }] };
  assert.equal(mergeConcurrentContent("resume-documents:v7", base, local, remote), null);
});

test("concurrent creation and deletion preserve unrelated records", () => {
  const base = { version: 1, drafts: [{ id: "a", title: "A" }] };
  const local = { version: 1, drafts: [] };
  const remote = { version: 1, drafts: [{ id: "a", title: "A" }, { id: "b", title: "B" }] };
  assert.deepEqual(mergeConcurrentContent("portfolio-drafts:v1", base, local, remote), { version: 1, drafts: [{ id: "b", title: "B" }] });
});

test("legacy blog edits become current Markdown records", () => {
  const parser = new BlogMarkdownDocumentParser(new BlogPostPolicy([{ id: "engineering", label: "Engineering", description: "Engineering posts" }]));
  const legacy = { version: 1, created: [{ id: "post-a", slug: "post-a", title: "Post A", summary: "A useful summary", date: "2026-09-20", categoryId: "engineering", tags: ["react"], content: "Some body content.", createdAt: "2026-09-20T00:00:00Z", updatedAt: "2026-09-20T00:00:00Z" }], overrides: [], deletedIds: [] };
  const migrated = migrateLegacyBlog(legacy, parser);
  assert.equal(migrated?.version, 2);
  assert.equal(migrated?.created[0]?.id, "post-a");
  assert.equal(parser.parse(migrated?.created[0]?.markdown ?? "").document?.metadata.title, "Post A");
});

class MemoryStorage implements Storage {
  private readonly values = new Map<string, string>();
  get length() { return this.values.size; }
  key(index: number) { return [...this.values.keys()][index] ?? null; }
  getItem(key: string) { return this.values.get(key) ?? null; }
  setItem(key: string, value: string) { this.values.set(key, value); }
  removeItem(key: string) { this.values.delete(key); }
  clear() { this.values.clear(); }
}

test("legacy browser drafts migrate once without erasing the original browser copy", async () => {
  const legacy = new MemoryStorage();
  const document = createBlankResumeDocument("Firefox draft");
  const original = JSON.stringify({ version: 7, documents: [document] });
  legacy.setItem("resume-documents:v7", original);
  let migrations = 0;
  const records: Record<string, { revision: number; value: unknown }> = {};
  const transport: SharedContentTransport = {
    async get() { return { snapshot: { records }, setting: { mode: "private", directory: ".resume-builder-data" }, commitWarning: null }; },
    async put() { throw new Error("Unexpected write"); },
    async transact() { throw new Error("Unexpected transaction"); },
    async migrate(entries) { migrations += 1; for (const [key, value] of Object.entries(entries)) records[key] = { revision: 1, value }; return { conflicts: [], imported: Object.keys(entries) }; },
  };
  const environment = { createEventStream: () => null, emit: () => undefined };
  const first = new SharedContentClient(transport, legacy, async () => "keep-existing", environment);
  await first.initialize();
  const second = new SharedContentClient(transport, legacy, async () => "keep-existing", environment);
  await second.initialize();
  assert.equal(migrations, 1);
  assert.equal(legacy.getItem("resume-documents:v7"), original);
  assert.equal((records["resume-documents:v7"].value as { documents: Array<{ title: string }> }).documents[0].title, "Firefox draft");
});

test("active editor lease defers legacy migration without blocking the app", async () => {
  const legacy = new MemoryStorage();
  legacy.setItem("resume-documents:v7", JSON.stringify({ version: 7, documents: [createBlankResumeDocument("Waiting draft")] }));
  const records: Record<string, { revision: number; value: unknown }> = {};
  let blocked = true;
  const transport: SharedContentTransport = {
    async get() { return { snapshot: { records }, setting: { mode: "private", directory: ".resume-builder-data" }, commitWarning: null }; },
    async put() { throw new Error("Unexpected write"); },
    async transact() { throw new Error("Unexpected transaction"); },
    async migrate(entries) {
      if (blocked) throw new SharedLeaseConflict("Draft is open elsewhere.");
      for (const [key, value] of Object.entries(entries)) records[key] = { revision: 1, value };
      return { conflicts: [], imported: Object.keys(entries) };
    },
  };
  const client = new SharedContentClient(transport, legacy, async () => "keep-existing", { createEventStream: () => null, emit: () => undefined });
  await client.initialize();
  assert.equal(client.getMigrationWarning(), "Draft is open elsewhere.");
  assert.equal(client.storage().getItem("resume-documents:v7"), null);
  blocked = false;
  await client.retryMigration();
  assert.equal(client.getMigrationWarning(), null);
  assert.ok(client.storage().getItem("resume-documents:v7"));
});
