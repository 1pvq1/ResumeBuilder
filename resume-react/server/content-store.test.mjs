import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import { mkdtemp, readFile, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { ProjectContentStore, StorageConflict, StorageLeaseConflict, StorageValidationError } from "./storage/ProjectContentStore.ts";
import { GitContentCommitter, SpawnGitRunner } from "./storage/GitContentCommitter.ts";
import { ContentEvents, isApprovedLocalRequest } from "./api/contentStore.ts";
import { EditLeaseService } from "./api/editLeases.ts";

async function createStore() {
  const root = await mkdtemp(join(tmpdir(), "resume-store-"));
  const store = new ProjectContentStore(root, fs);
  await store.initialize();
  return { root, store };
}
const run = promisify(execFile);

test("writes revisions atomically and rejects stale writes", async (context) => {
  const { root, store } = await createStore();
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  assert.equal((await store.put("resume-documents:v7", { version: 7, documents: [] }, 0)).revision, 1);
  await assert.rejects(store.put("resume-documents:v7", { version: 7, documents: [{ id: "a", title: "A" }] }, 0), StorageConflict);
  const disk = JSON.parse(await readFile(store.dataPath(), "utf8"));
  assert.equal(disk.records["resume-documents:v7"].revision, 1);
  assert.deepEqual(disk.records["resume-documents:v7"].value.documents, []);
});

test("each edited draft tracks its own revision", async (context) => {
  const { root, store } = await createStore();
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  const first = await store.put("resume-documents:v7", { version: 7, documents: [{ id: "a", title: "A" }, { id: "b", title: "B" }] }, 0);
  const second = await store.put("resume-documents:v7", { version: 7, documents: [{ id: "a", title: "A2" }, { id: "b", title: "B" }] }, 1);
  assert.deepEqual(first.itemRevisions, { "documents:a": 1, "documents:b": 1 });
  assert.deepEqual(second.itemRevisions, { "documents:a": 2, "documents:b": 1 });
});

test("cross-module transaction is all-or-nothing on a stale revision", async (context) => {
  const { root, store } = await createStore();
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  await store.put("portfolio-drafts:v1", { version: 1, drafts: [] }, 0);
  await assert.rejects(store.putMany([
    { key: "portfolio-drafts:v1", value: { version: 1, drafts: [{ id: "draft" }] }, expectedRevision: 0 },
    { key: "platform-content-sync:v1", value: { version: 1, decisions: [], links: [{ id: "link" }] }, expectedRevision: 0 },
  ]), StorageConflict);
  assert.equal(store.getRecord("platform-content-sync:v1"), null);
  assert.deepEqual(store.getRecord("portfolio-drafts:v1").value.drafts, []);
});

test("migrates without duplicates and keeps both linked languages", async (context) => {
  const { root, store } = await createStore();
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  const english = { id: "resume-1", translationGroupId: "resume-1", locale: "en", title: "Old" };
  const chinese = { id: "resume-zh", translationGroupId: "resume-1", locale: "zh", title: "旧" };
  await store.migrate({ "resume-documents:v7": { version: 7, documents: [english, chinese] } });
  const identical = await store.migrate({ "resume-documents:v7": { version: 7, documents: [english, chinese] } });
  assert.deepEqual(identical.conflicts, []);
  const imported = { "resume-documents:v7": { version: 7, documents: [{ ...english, title: "New" }, { ...chinese, title: "新" }] } };
  assert.deepEqual((await store.migrate(imported)).conflicts, ["resume-documents:v7"]);
  await store.migrate(imported, { "resume-documents:v7": "keep-both" });
  const documents = store.getRecord("resume-documents:v7").value.documents;
  assert.equal(documents.length, 4);
  assert.equal(documents[2].translationGroupId, documents[3].translationGroupId);
  assert.notEqual(documents[2].translationGroupId, documents[0].translationGroupId);
  assert.notEqual(documents[2].id, documents[0].id);
});

test("legacy browsers import different drafts without prompting", async (context) => {
  const { root, store } = await createStore();
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  await store.migrate({ "resume-documents:v7": { version: 7, documents: [{ id: "firefox", title: "Firefox" }] } });
  const result = await store.migrate({ "resume-documents:v7": { version: 7, documents: [{ id: "chrome", title: "Chrome" }] } });
  assert.deepEqual(result.conflicts, []);
  assert.deepEqual(store.getRecord("resume-documents:v7").value.documents.map((doc) => doc.id), ["firefox", "chrome"]);
});

test("migration cannot change an actively edited draft or partly import other records", async (context) => {
  const { root, store } = await createStore();
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  await store.put("resume-documents:v7", { version: 7, documents: [{ id: "active", title: "Current" }] }, 0);
  const before = store.getSnapshot();
  await assert.rejects(store.migrate({
    "resume-documents:v7": { version: 7, documents: [{ id: "active", title: "Older browser" }] },
    "portfolio-drafts:v1": { version: 1, drafts: [] },
  }, { "resume-documents:v7": "replace" }, (key, oldValue, nextValue) =>
    key !== "resume-documents:v7" || JSON.stringify(oldValue) === JSON.stringify(nextValue)), StorageLeaseConflict);
  assert.deepEqual(store.getSnapshot(), before);
});

test("keep-both remaps imported portfolio and content links to the cloned resume", async (context) => {
  const { root, store } = await createStore();
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  await store.migrate({ "resume-documents:v7": { version: 7, documents: [{ id: "same", title: "Original", translationGroupId: "same" }] } });
  const entries = {
    "resume-documents:v7": { version: 7, documents: [{ id: "same", title: "Imported", translationGroupId: "same" }] },
    "portfolio-drafts:v1": { version: 1, drafts: [{ id: "portfolio", sourceResumeDocumentId: "same" }] },
    "platform-content-sync:v1": { version: 1, decisions: [], links: [{ id: "link", sourceDocumentId: "same", targetRecordId: "portfolio" }] },
  };
  await store.migrate(entries, { "resume-documents:v7": "keep-both" });
  const cloned = store.getRecord("resume-documents:v7").value.documents[1];
  assert.notEqual(cloned.id, "same");
  assert.equal(store.getRecord("portfolio-drafts:v1").value.drafts[0].sourceResumeDocumentId, cloned.id);
  assert.equal(store.getRecord("platform-content-sync:v1").value.links[0].sourceDocumentId, cloned.id);
});

test("directory selection rejects project escape and preserves old file", async (context) => {
  const { root, store } = await createStore();
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  await store.put("blog-posts:v2", { version: 2, created: [], overrides: [], deletedIds: [] }, 0);
  await symlink(tmpdir(), join(root, "escape"));
  await assert.rejects(store.changeSetting({ mode: "private", directory: "escape/out" }), StorageValidationError);
  await assert.rejects(store.changeSetting({ mode: "private", directory: "../outside" }), StorageValidationError);
  const original = store.dataPath();
  await store.changeSetting({ mode: "git-tracked", directory: "content" });
  assert.deepEqual(JSON.parse(await readFile(original, "utf8")), JSON.parse(await readFile(store.dataPath(), "utf8")));
});

test("failed atomic rename leaves the last saved snapshot intact", async (context) => {
  const root = await mkdtemp(join(tmpdir(), "resume-store-fail-"));
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  const store = new ProjectContentStore(root, fs);
  await store.initialize();
  await store.put("resume-documents:v7", { version: 7, documents: [] }, 0);
  const failing = new ProjectContentStore(root, { ...fs, async rename(from, to) { if (String(to).endsWith("content-store.v1.json")) throw new Error("disk failure"); return fs.rename(from, to); } });
  await failing.initialize();
  await assert.rejects(failing.put("resume-documents:v7", { version: 7, documents: [{ id: "draft", title: "Draft" }] }, 1), /disk failure/);
  assert.equal(failing.getRecord("resume-documents:v7").revision, 1);
  assert.equal(JSON.parse(await readFile(store.dataPath(), "utf8")).records["resume-documents:v7"].revision, 1);
});

test("failed directory switch keeps the old location active", async (context) => {
  const root = await mkdtemp(join(tmpdir(), "resume-store-switch-"));
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  const store = new ProjectContentStore(root, { ...fs, async rename(from, to) { if (String(to).endsWith("storage-config.v1.json")) throw new Error("config failure"); return fs.rename(from, to); } });
  await store.initialize();
  await store.put("resume-documents:v7", { version: 7, documents: [] }, 0);
  await assert.rejects(store.changeSetting({ mode: "private", directory: "other-private" }), /config failure/);
  assert.equal(store.getSetting().directory, ".resume-builder-data");
  assert.equal(store.getRecord("resume-documents:v7").revision, 1);
});

test("git commit confines itself to the content file", async (context) => {
  const { root, store } = await createStore();
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  await store.changeSetting({ mode: "git-tracked", directory: "data" });
  const calls = [];
  const committer = new GitContentCommitter(store, { async run(args) { calls.push(args); return { code: 0, stderr: "" }; } }, root);
  await committer.commit();
  assert.deepEqual(calls[0], ["add", "-f", "--", "data/content-store.v1.json"]);
  assert.deepEqual(calls[1], ["commit", "--only", "-m", "Update resume builder content", "--", "data/content-store.v1.json"]);
});

test("real git commit leaves unrelated staged work staged", async (context) => {
  const { root, store } = await createStore();
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  await run("git", ["init", "-q"], { cwd: root });
  await run("git", ["config", "user.name", "Resume Test"], { cwd: root });
  await run("git", ["config", "user.email", "resume@example.invalid"], { cwd: root });
  await fs.writeFile(join(root, "unrelated.txt"), "staged change\n");
  await run("git", ["add", "unrelated.txt"], { cwd: root });
  await store.put("resume-documents:v7", { version: 7, documents: [] }, 0);
  await store.changeSetting({ mode: "git-tracked", directory: ".resume-builder-data" });
  const committer = new GitContentCommitter(store, new SpawnGitRunner(root), root);
  await committer.commit();
  assert.equal(committer.getWarning(), null);
  const { stdout: committed } = await run("git", ["show", "--pretty=format:", "--name-only", "HEAD"], { cwd: root });
  const { stdout: staged } = await run("git", ["diff", "--cached", "--name-only"], { cwd: root });
  assert.match(committed, /content-store\.v1\.json/);
  assert.doesNotMatch(committed, /unrelated\.txt/);
  assert.match(staged, /unrelated\.txt/);
});

test("handoff transfers only after claim and stale owners cannot renew", async (context) => {
  const { root, store } = await createStore();
  context.after(() => fs.rm(root, { recursive: true, force: true }));
  const committer = new GitContentCommitter(store, { async run() { return { code: 0, stderr: "" }; } }, root);
  let now = 100;
  const leases = new EditLeaseService(new ContentEvents(), () => now, committer, 1000);
  const a = leases.acquire("resume:one", "a", "Firefox").lease;
  const handoff = leases.beginTransfer("resume:one", "a", a.token);
  assert.equal(leases.get("resume:one").clientId, "a");
  const b = leases.acquire("resume:one", "b", "Chrome", handoff).lease;
  assert.equal(leases.get("resume:one").clientId, "b");
  assert.equal(leases.renew("resume:one", "a", a.token), false);
  now += 1001;
  assert.equal(leases.get("resume:one"), null);
  assert.equal(leases.acquire("resume:one", "a", "Firefox").granted, true);
  committer.close();
});

test("content mutation accepts only approved local origins", () => {
  const request = (host, origin, remoteAddress = "127.0.0.1") => ({ headers: { host, origin }, socket: { remoteAddress } });
  const approved = new Set(["http://localhost:5173"]);
  assert.equal(isApprovedLocalRequest(request("localhost:5173", "http://localhost:5173"), true, approved), true);
  assert.equal(isApprovedLocalRequest(request("localhost:5173", "https://evil.example"), true, approved), false);
  assert.equal(isApprovedLocalRequest(request("localhost:5173", "http://localhost:9999"), true, approved), false);
  assert.equal(isApprovedLocalRequest(request("evil.example:5173", "http://localhost:5173"), true, approved), false);
  assert.equal(isApprovedLocalRequest(request("localhost:5173", "http://localhost:5173", "192.168.1.8"), true, approved), false);
});
