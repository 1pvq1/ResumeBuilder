import { test } from "node:test";
import { strict as assert } from "node:assert";
import { listResumeTemplateCards } from "../features/resume/mappers/resumeTemplate.mapper";
import {
  ResumeTemplateCatalogViewModel,
  readResumeTemplateViewMode,
} from "../features/resume/viewmodels/ResumeTemplateCatalogViewModel";

test("resume template catalog view model normalizes URL filters and keeps grid as the default view", () => {
  const viewModel = new ResumeTemplateCatalogViewModel(listResumeTemplateCards());
  const state = viewModel.getState(new URLSearchParams("category=mobile&tag=swiftui&view=list"));

  assert.equal(state.viewMode, "list");
  assert.deepEqual(state.filter, { categoryId: "mobile", tag: "SwiftUI", query: undefined });
  assert.ok(state.templates.every((template) => template.categoryId === "mobile"));
  assert.equal(readResumeTemplateViewMode("unknown"), "grid");
  assert.deepEqual(
    viewModel.getState(new URLSearchParams("category=unknown&tag=missing")).filter,
    { categoryId: undefined, tag: undefined, query: undefined },
  );
});

test("resume template catalog search and search-param updates stay stable across views", () => {
  const viewModel = new ResumeTemplateCatalogViewModel(listResumeTemplateCards());
  const gridState = viewModel.getState(new URLSearchParams("q=android"));
  const listState = viewModel.getState(new URLSearchParams("q=android&view=list"));

  assert.ok(gridState.templates.some((template) => template.id === "android"));
  assert.deepEqual(gridState.templates.map((template) => template.id), listState.templates.map((template) => template.id));
  assert.equal(
    viewModel.updateSearchParams(new URLSearchParams("view=list&tag=SwiftUI"), { tag: undefined }).toString(),
    "view=list",
  );
});
