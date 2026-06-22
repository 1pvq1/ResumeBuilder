import { test } from "node:test";
import { strict as assert } from "node:assert";
import { blogCategories, seedBlogPosts } from "../content/blog";
import { BlogQueryService } from "../features/blog/application/BlogQueryService";
import { LocalStorageBlogPostRepository } from "../features/blog/infrastructure/LocalStorageBlogPostRepository";
import { BlogIndexViewModel, readViewMode } from "../features/blog/presentation/viewmodels/BlogIndexViewModel";
import { canAccessBlogAuthoring } from "../features/blog/presentation/viewmodels/blogAuthoringAccess";

test("index view model applies URL filters and defaults unsupported view modes", () => {
  const queries = new BlogQueryService(new LocalStorageBlogPostRepository(seedBlogPosts), blogCategories);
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

test("authoring is available only while development Edit Mode is active", () => {
  assert.equal(canAccessBlogAuthoring("view", true), false);
  assert.equal(canAccessBlogAuthoring("edit", false), false);
  assert.equal(canAccessBlogAuthoring("edit", true), true);
});
