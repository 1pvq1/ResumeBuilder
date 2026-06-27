import { test } from "node:test";
import { strict as assert } from "node:assert";
import { BlogQueryService } from "../features/blog/application/BlogQueryService";
import { createBlogModule } from "../features/blog/application/BlogModule";
import { BlogMarkdownDocumentParser } from "../features/blog/domain/blogMarkdownDocumentParser";
import { BlogPostPolicy } from "../features/blog/domain/blogPostPolicy";
import { LocalStorageBlogPostRepository } from "../features/blog/infrastructure/LocalStorageBlogPostRepository";
import { BlogIndexViewModel, readViewMode } from "../features/blog/presentation/viewmodels/BlogIndexViewModel";
import { canAccessBlogAuthoring } from "../features/blog/presentation/viewmodels/blogAuthoringAccess";
import { BlogEditorViewModel } from "../features/blog/presentation/viewmodels/BlogEditorViewModel";

const categories = [{ id: "architecture", label: "Architecture", description: "Architecture notes." }] as const;
const seeds = [{ id: "seed-post", slug: "seed-post", markdown: `---\ntitle: "Seed post"\nsummary: "Seed summary"\ndate: "2025-01-01"\ncategory: architecture\ntags:\n  - Compose\n---\n\nSeed body.` }] as const;
const dynamicSeeds = [
  ...seeds,
  { id: "dynamic-post", slug: "dynamic-post", markdown: `---\ntitle: "Dynamic post"\nsummary: "Dynamic summary"\ndate: "2025-02-01"\ncategory: ai-research\ntags:\n  - LLM\n---\n\nDynamic body.` },
] as const;

test("index view model applies URL filters and defaults unsupported view modes", () => {
  const parser = new BlogMarkdownDocumentParser(new BlogPostPolicy(categories));
  const queries = new BlogQueryService(new LocalStorageBlogPostRepository(seeds, parser), categories, parser);
  const viewModel = new BlogIndexViewModel(queries);
  const state = viewModel.getState(new URLSearchParams("category=architecture&tag=Compose&view=timeline"));

  assert.equal(state.viewMode, "timeline");
  assert.equal(state.posts.length, 1);
  assert.equal(readViewMode("unknown"), "grid");
  assert.deepEqual(viewModel.getState(new URLSearchParams("category=unknown&tag=missing")).filter, { categoryId: undefined, tag: undefined, query: undefined });
  const filteredIds = ["grid", "list", "timeline"].map((view) => viewModel.getState(new URLSearchParams(`category=architecture&view=${view}`)).posts.map((post) => post.id));
  assert.deepEqual(filteredIds[0], filteredIds[1]);
  assert.deepEqual(filteredIds[1], filteredIds[2]);
  assert.equal(viewModel.updateSearchParams(new URLSearchParams("view=list&tag=KMP"), { tag: undefined }).toString(), "view=list");
});

test("index view model normalizes filters against dynamic taxonomy from post metadata", () => {
  const parser = new BlogMarkdownDocumentParser(new BlogPostPolicy(categories));
  const queries = new BlogQueryService(new LocalStorageBlogPostRepository(dynamicSeeds, parser), categories, parser);
  const viewModel = new BlogIndexViewModel(queries);
  const state = viewModel.getState(new URLSearchParams("category=ai-research&tag=llm"));

  assert.deepEqual(state.categories.map((category) => category.id), ["architecture", "ai-research"]);
  assert.equal(state.categories.find((category) => category.id === "ai-research")?.label, "AI Research");
  assert.deepEqual(state.tags, ["Compose", "LLM"]);
  assert.deepEqual(state.filter, { categoryId: "ai-research", tag: "LLM", query: undefined });
  assert.equal(state.posts.length, 1);
  assert.deepEqual(viewModel.getState(new URLSearchParams("category=unknown&tag=missing")).filter, { categoryId: undefined, tag: undefined, query: undefined });
});

test("authoring is available only while development Edit Mode is active", () => {
  assert.equal(canAccessBlogAuthoring("view", true), false);
  assert.equal(canAccessBlogAuthoring("edit", false), false);
  assert.equal(canAccessBlogAuthoring("edit", true), true);
});

test("editor exposes reference templates and parses their Markdown previews", () => {
  const module = createBlogModule({
    seedPosts: seeds,
    categories,
    templates: [{ id: "reference", label: "Reference", description: "Reference source", markdown: seeds[0]!.markdown }],
    clock: { now: () => "2026-06-23T00:00:00.000Z" },
    idGenerator: { create: () => "post" },
    slugGenerator: { create: () => "post" },
  });
  const editor = new BlogEditorViewModel(module.queries, module.commands, module.parser, module.templates, module.clock);
  const template = editor.findTemplate("reference");

  assert.equal(editor.listTemplates().length, 1);
  assert.equal(editor.preview(template?.markdown ?? "").document?.metadata.title, "Seed post");
  assert.match(editor.preview("# Missing frontmatter").error ?? "", /Start the document/);
});
