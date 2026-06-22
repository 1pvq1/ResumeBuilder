import { test } from "node:test";
import { strict as assert } from "node:assert";
import { blogCategories, seedBlogPosts } from "../content/blog";
import { createBlogModule } from "../features/blog/application/BlogModule";
import { LocalStorageBlogPostRepository } from "../features/blog/infrastructure/LocalStorageBlogPostRepository";
import type { BlogStorage } from "../features/blog/infrastructure/BlogStorage";

class MemoryBlogStorage implements BlogStorage {
  private readonly values = new Map<string, string>();
  getItem(key: string) { return this.values.get(key) ?? null; }
  setItem(key: string, value: string) { this.values.set(key, value); }
}

test("local repository persists seed overrides and seed tombstones without mutating seeds", () => {
  const storage = new MemoryBlogStorage();
  const repository = new LocalStorageBlogPostRepository(seedBlogPosts, storage);
  const seed = repository.findById("compose-multiplatform-practices");
  assert.ok(seed);
  repository.save({ ...seed, title: "Edited title", tags: ["Edited"] });

  const reloaded = new LocalStorageBlogPostRepository(seedBlogPosts, storage);
  assert.equal(reloaded.findById(seed.id)?.title, "Edited title");
  assert.equal(seedBlogPosts[0]?.title.includes("Building High-Cohesion"), true);
  assert.equal(reloaded.delete(seed.id), true);
  assert.equal(new LocalStorageBlogPostRepository(seedBlogPosts, storage).findById(seed.id), null);
});

test("blog commands create unique stable slugs and query filters compose", () => {
  const module = createBlogModule({
    seedPosts: seedBlogPosts,
    categories: blogCategories,
    storage: new MemoryBlogStorage(),
    clock: { now: () => "2026-06-22T00:00:00.000Z" },
    idGenerator: { create: () => "new-post" },
    slugGenerator: { create: () => "compose-multiplatform-practices" },
  });
  const result = module.commands.create({
    title: "Another Compose post",
    summary: "A second article about Compose.",
    content: "One two three.",
    date: "2026-06-22",
    categoryId: "architecture",
    tags: ["Compose", "compose", "Kotlin"],
  });

  assert.ok(result.post);
  assert.equal(result.post?.slug, "compose-multiplatform-practices-2");
  assert.deepEqual(result.post?.tags, ["Compose", "Kotlin"]);
  assert.equal(module.queries.list({ categoryId: "architecture", tag: "compose", query: "second" }).length, 1);

  const updated = module.commands.update(result.post?.id ?? "", { ...result.post!, title: "Renamed", tags: ["Compose"] });
  assert.equal(updated.post?.slug, "compose-multiplatform-practices-2");
});

test("malformed storage payload does not break the seed catalog", () => {
  const storage = new MemoryBlogStorage();
  storage.setItem("blog-posts:v1", "not-json");
  const repository = new LocalStorageBlogPostRepository(seedBlogPosts, storage);
  assert.equal(repository.list().length, seedBlogPosts.length);
});
