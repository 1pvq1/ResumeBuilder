import { test } from "node:test";
import { strict as assert } from "node:assert";
import { BlogMarkdownDocumentParser } from "../features/blog/domain/blogMarkdownDocumentParser";
import { BlogPostPolicy } from "../features/blog/domain/blogPostPolicy";

const categories = [{ id: "architecture", label: "Architecture", description: "Architecture notes." }] as const;
const parser = new BlogMarkdownDocumentParser(new BlogPostPolicy(categories));

const validMarkdown = `---
title: "Architecture note"
summary: "A short summary."
date: "2026-06-23"
category: architecture
tags:
  - React
  - react
  - Architecture
---

Markdown body words.`;

test("Markdown parser extracts frontmatter, normalizes tags, and isolates the body", () => {
  const result = parser.parse(validMarkdown);

  assert.equal(result.error, null);
  assert.equal(result.document?.metadata.title, "Architecture note");
  assert.deepEqual(result.document?.metadata.tags, ["React", "Architecture"]);
  assert.equal(result.document?.content, "Markdown body words.");
});

test("Markdown parser accepts dynamic slug categories and rejects malformed category ids", () => {
  const dynamic = parser.parse(validMarkdown.replace("category: architecture", "category: ai-research"));

  assert.equal(dynamic.error, null);
  assert.equal(dynamic.document?.metadata.categoryId, "ai-research");
  assert.match(parser.parse(validMarkdown.replace("category: architecture", "category: AI Research")).error ?? "", /category id/);
  assert.match(parser.parse(validMarkdown.replace("category: architecture", "category: ''")).error ?? "", /category id/);
});

test("Markdown parser rejects malformed frontmatter, invalid tag shapes, and empty bodies", () => {
  assert.match(parser.parse("# Missing frontmatter").error ?? "", /Start the document/);
  assert.match(parser.parse(`---\ntitle: Test\nsummary: Test\ndate: "2026-06-23"\ncategory: architecture\ntags: React\n---\n\nBody`).error ?? "", /tags must/);
  assert.match(parser.parse(`---\ntitle: Test\nsummary: Test\ndate: "2026-06-23"\ncategory: architecture\ntags: []\n---\n`).error ?? "", /body is required/);
});

test("Markdown serializer round-trips valid metadata and Markdown bodies", () => {
  const markdown = parser.serialize({ title: "Round trip", summary: "Summary", date: "2026-06-23", categoryId: "architecture", tags: ["TypeScript"] }, "## Body");
  const result = parser.parse(markdown);

  assert.equal(result.document?.metadata.categoryId, "architecture");
  assert.equal(result.document?.content, "## Body");
});
