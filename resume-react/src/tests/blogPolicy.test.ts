import { test } from "node:test";
import { strict as assert } from "node:assert";
import { blogCategories } from "../content/blog";
import { BlogPostPolicy } from "../features/blog/domain/blogPostPolicy";

test("blog policy validates required fields and normalizes tags", () => {
  const policy = new BlogPostPolicy(blogCategories);
  const result = policy.validate({
    title: "  Architecture note  ",
    summary: "  A short summary. ",
    content: "  Content words.  ",
    date: "2026-06-22",
    categoryId: "architecture",
    tags: [" React", "react", "Architecture", "  "],
  });

  assert.deepEqual(result.errors, {});
  assert.equal(result.value?.title, "Architecture note");
  assert.deepEqual(result.value?.tags, ["React", "Architecture"]);
  assert.equal(policy.readingTime("one two three"), "1 min read");
});

test("blog policy rejects invalid date and category input", () => {
  const policy = new BlogPostPolicy(blogCategories);
  const result = policy.validate({ title: "", summary: "", content: "", date: "2026-02-31", categoryId: "unknown", tags: [] });

  assert.equal(result.value, null);
  assert.equal(result.errors.title, "Title is required.");
  assert.equal(result.errors.date, "Use a valid YYYY-MM-DD date.");
  assert.equal(result.errors.categoryId, "Select a valid category.");
});
