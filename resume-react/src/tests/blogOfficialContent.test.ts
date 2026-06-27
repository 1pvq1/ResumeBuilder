import { test } from "node:test";
import { strict as assert } from "node:assert";
import { createBlogModule } from "../features/blog/application/BlogModule";
import type { BlogFetchClient, BlogFetchResponse } from "../features/blog/infrastructure/BlogOfficialContentLoader";

const categories = [{ id: "architecture", label: "Architecture", description: "Architecture notes." }] as const;
const templateMarkdown = `---\ntitle: "Template post"\nsummary: "Template summary"\ndate: "2026-01-01"\ncategory: architecture\ntags:\n  - Template\n---\n\nTemplate body.`;
const officialMarkdown = `---\ntitle: "Official post"\nsummary: "Official summary"\ndate: "2026-02-01"\ncategory: architecture\ntags:\n  - Official\n---\n\nOfficial body.`;
const officialDynamicMarkdown = `---\ntitle: "Official dynamic post"\nsummary: "Official dynamic summary"\ndate: "2026-03-01"\ncategory: ai-research\ntags:\n  - LLM\n---\n\nOfficial dynamic body.`;

class FakeFetchClient implements BlogFetchClient {
  private readonly sources: Record<string, string>;

  constructor(sources: Record<string, string>) {
    this.sources = sources;
  }

  async fetch(url: string): Promise<BlogFetchResponse> {
    const source = this.sources[url];
    return {
      ok: source !== undefined,
      status: source === undefined ? 404 : 200,
      text: async () => source ?? "",
    };
  }

  resolve(url: string, base?: string) {
    return new URL(url, base ?? "https://example.test/").toString();
  }
}

function createModule(fetchClient: BlogFetchClient) {
  return createBlogModule({
    seedPosts: [],
    categories,
    templates: [{ id: "template", label: "Template", description: "Reference", markdown: templateMarkdown }],
    fetchClient,
    clock: { now: () => "2026-06-23T00:00:00.000Z" },
    idGenerator: { create: () => "local-post" },
    slugGenerator: { create: (title) => title.toLocaleLowerCase().replace(/\s+/g, "-") },
  });
}

test("official manifest content loads atomically while fixed templates stay out of the public catalog", async () => {
  const module = createModule(new FakeFetchClient({
    "https://example.test/content/manifest.json": JSON.stringify({ version: 1, posts: [{ path: "posts/official.md" }] }),
    "https://example.test/content/posts/official.md": officialMarkdown,
  }));

  assert.equal(module.queries.list().length, 0);
  assert.equal(module.templates.length, 1);
  const result = await module.loadOfficialContent("https://example.test/content/manifest.json");

  assert.equal(result.error, null);
  assert.equal(module.queries.list()[0]?.title, "Official post");
  assert.equal(module.queries.list()[0]?.origin, "official");
  assert.equal(module.commands.delete(module.queries.list()[0]?.id ?? ""), false);
});

test("failed official reload retains the previously loaded catalog", async () => {
  const module = createModule(new FakeFetchClient({
    "https://example.test/content/manifest.json": JSON.stringify({ version: 1, posts: [{ path: "posts/official.md" }] }),
    "https://example.test/content/posts/official.md": officialMarkdown,
  }));
  await module.loadOfficialContent("https://example.test/content/manifest.json");
  const failed = await module.loadOfficialContent("https://example.test/missing.json");

  assert.match(failed.error ?? "", /Manifest request failed/);
  assert.equal(module.queries.list()[0]?.title, "Official post");
});

test("official Markdown metadata contributes dynamic category and tag filters after loading", async () => {
  const module = createModule(new FakeFetchClient({
    "https://example.test/content/manifest.json": JSON.stringify({ version: 1, posts: [{ path: "posts/official-dynamic.md" }] }),
    "https://example.test/content/posts/official-dynamic.md": officialDynamicMarkdown,
  }));

  await module.loadOfficialContent("https://example.test/content/manifest.json");

  assert.deepEqual(module.queries.listCategories().map((category) => category.id), ["architecture", "ai-research"]);
  assert.equal(module.queries.listCategories().find((category) => category.id === "ai-research")?.label, "AI Research");
  assert.deepEqual(module.queries.listTags(), ["LLM"]);
});
