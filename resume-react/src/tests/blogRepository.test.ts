import { test } from "node:test";
import { strict as assert } from "node:assert";
import { createBlogModule } from "../features/blog/application/BlogModule";
import { BlogMarkdownDocumentParser } from "../features/blog/domain/blogMarkdownDocumentParser";
import { BlogPostPolicy } from "../features/blog/domain/blogPostPolicy";
import { LocalStorageBlogPostRepository } from "../features/blog/infrastructure/LocalStorageBlogPostRepository";
import type { BlogStorage } from "../features/blog/infrastructure/BlogStorage";

const categories = [{ id: "architecture", label: "Architecture", description: "Architecture notes." }] as const;
const seedMarkdown = `---\ntitle: "Seed post"\nsummary: "Seed summary"\ndate: "2025-01-01"\ncategory: architecture\ntags:\n  - Seed\n---\n\nSeed body.`;
const seeds = [{ id: "seed-post", slug: "seed-post", markdown: seedMarkdown }] as const;
const templates = [{ id: "seed-template", label: "Seed template", description: "Seed reference", markdown: seedMarkdown }] as const;

class MemoryBlogStorage implements BlogStorage {
  private readonly values = new Map<string, string>();
  getItem(key: string) { return this.values.get(key) ?? null; }
  setItem(key: string, value: string) { this.values.set(key, value); }
}

function createParser() {
  return new BlogMarkdownDocumentParser(new BlogPostPolicy(categories));
}

test("local repository persists Markdown seed overrides and seed tombstones without mutating sources", () => {
  const storage = new MemoryBlogStorage();
  const parser = createParser();
  const repository = new LocalStorageBlogPostRepository(seeds, parser, storage);
  const seed = repository.findById("seed-post");
  assert.ok(seed);
  repository.save({ ...seed, markdown: parser.serialize({ title: "Edited title", summary: "Edited summary", date: "2025-01-01", categoryId: "architecture", tags: ["Edited"] }, "Edited body.") });

  const reloaded = new LocalStorageBlogPostRepository(seeds, parser, storage);
  assert.equal(parser.toPost(reloaded.findById(seed.id) ?? seed)?.title, "Edited title");
  assert.match(seeds[0]?.markdown ?? "", /Seed post/);
  assert.equal(reloaded.delete(seed.id), true);
  assert.equal(new LocalStorageBlogPostRepository(seeds, parser, storage).findById(seed.id), null);
});

test("v1 structured storage migrates to Markdown records and writes v2 on mutation", () => {
  const storage = new MemoryBlogStorage();
  storage.setItem("blog-posts:v1", JSON.stringify({ version: 1, created: [{ id: "legacy", slug: "legacy", title: "Legacy", summary: "Legacy summary", content: "Legacy body.", date: "2025-02-01", categoryId: "architecture", tags: ["Legacy"], readingTime: "1 min read", createdAt: "2025-02-01T00:00:00.000Z", updatedAt: "2025-02-01T00:00:00.000Z" }], overrides: [], deletedIds: [] }));
  const parser = createParser();
  const repository = new LocalStorageBlogPostRepository(seeds, parser, storage);
  const legacy = repository.findById("legacy");
  assert.ok(legacy);
  assert.equal(parser.toPost(legacy)?.title, "Legacy");

  repository.save(legacy);
  assert.equal(JSON.parse(storage.getItem("blog-posts:v2") ?? "{}").version, 2);
});

test("blog commands accept Markdown only, preserve slugs, and derive reading time from body", () => {
  const module = createBlogModule({
    seedPosts: seeds,
    categories,
    templates,
    storage: new MemoryBlogStorage(),
    clock: { now: () => "2026-06-23T00:00:00.000Z" },
    idGenerator: { create: () => "new-post" },
    slugGenerator: { create: () => "seed-post" },
  });
  const markdown = `---\ntitle: "Another post"\nsummary: "A second article."\ndate: "2026-06-23"\ncategory: architecture\ntags:\n  - Compose\n---\n\nOne two three.`;
  const result = module.commands.create({ markdown });

  assert.equal(result.post?.slug, "seed-post-2");
  assert.equal(result.post?.readingTime, "1 min read");
  assert.equal(module.queries.list({ categoryId: "architecture", tag: "compose", query: "second" }).length, 1);

  const updated = module.commands.update(result.post?.id ?? "", { markdown: markdown.replace("Another post", "Renamed") });
  assert.equal(updated.post?.slug, "seed-post-2");
});

test("blog taxonomy includes configured defaults plus categories and tags discovered from saved Markdown", () => {
  const module = createBlogModule({
    seedPosts: [],
    categories,
    templates,
    storage: new MemoryBlogStorage(),
    clock: { now: () => "2026-06-23T00:00:00.000Z" },
    idGenerator: { create: () => "dynamic-post" },
    slugGenerator: { create: () => "dynamic-post" },
  });

  assert.deepEqual(module.queries.listCategories().map((category) => category.id), ["architecture"]);
  assert.deepEqual(module.queries.listTags(), []);

  const created = module.commands.create({
    markdown: `---\ntitle: "Dynamic post"\nsummary: "Dynamic summary."\ndate: "2026-06-23"\ncategory: ai-research\ntags:\n  - LLM\n  - Research\n---\n\nDynamic body.`,
  });

  assert.equal(created.post?.categoryId, "ai-research");
  assert.deepEqual(module.queries.listCategories().map((category) => category.id), ["architecture", "ai-research"]);
  assert.equal(module.queries.listCategories().find((category) => category.id === "ai-research")?.label, "AI Research");
  assert.deepEqual(module.queries.listTags(), ["LLM", "Research"]);
});

test("malformed storage payload does not break the seed catalog", () => {
  const storage = new MemoryBlogStorage();
  storage.setItem("blog-posts:v2", "not-json");
  const repository = new LocalStorageBlogPostRepository(seeds, createParser(), storage);
  assert.equal(repository.list().length, seeds.length);
});
