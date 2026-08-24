import { test } from "node:test";
import { strict as assert } from "node:assert";
import { applyMarkdownFormat, countMarkdownWords } from "../shared/lib/markdownFormatting";
import { languageLabel, normalizeMarkdownLanguage } from "../shared/lib/markdownLanguages";
import { safeMarkdownUrl } from "../shared/lib/markdownUrls";

test("Markdown formatting wraps selections and preserves the inner selection", () => {
  const bold = applyMarkdownFormat("Alpha beta", { from: 6, to: 10 }, "bold");
  assert.equal(bold.value, "Alpha **beta**");
  assert.deepEqual(bold.selection, { from: 8, to: 12 });

  const empty = applyMarkdownFormat("", { from: 0, to: 0 }, "inline-code");
  assert.equal(empty.value, "`code`");
  assert.deepEqual(empty.selection, { from: 1, to: 5 });
});

test("Markdown formatting applies block prefixes and fenced code", () => {
  const ordered = applyMarkdownFormat("First\nSecond", { from: 0, to: 12 }, "ordered-list");
  assert.equal(ordered.value, "1. First\n2. Second");

  const fenced = applyMarkdownFormat("before code after", { from: 7, to: 11 }, "code-block");
  assert.equal(fenced.value, "before \n```text\ncode\n```\n after");
  assert.equal(fenced.value.slice(fenced.selection.from, fenced.selection.to), "code");
});

test("Markdown word count ignores frontmatter, code blocks, and link destinations", () => {
  const markdown = `---\ntitle: Hidden words\n---\n\nVisible words [read more](https://example.com).\n\n\`\`\`ts\nconst hidden = true;\n\`\`\``;
  assert.equal(countMarkdownWords(markdown), 4);
});

test("Markdown language aliases normalize deterministically", () => {
  assert.equal(normalizeMarkdownLanguage("TS"), "typescript");
  assert.equal(normalizeMarkdownLanguage("shell"), "bash");
  assert.equal(normalizeMarkdownLanguage("unknown-language"), null);
  assert.equal(languageLabel("js"), "JavaScript");
  assert.equal(languageLabel("unknown-language"), "UNKNOWN-LANGUAGE");
});

test("Markdown URLs allow safe protocols and reject executable schemes", () => {
  assert.equal(safeMarkdownUrl("/images/cover.png"), "/images/cover.png");
  assert.equal(safeMarkdownUrl("https://example.com/post"), "https://example.com/post");
  assert.equal(safeMarkdownUrl("mailto:author@example.com"), "mailto:author@example.com");
  assert.equal(safeMarkdownUrl("javascript:alert(1)"), "");
  assert.equal(safeMarkdownUrl("data:text/html,unsafe"), "");
});
