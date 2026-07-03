import { test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const repoRoot = process.cwd();
const auditedFiles = [
  join(repoRoot, "index.html"),
  join(repoRoot, "src", "content", "site", "index.ts"),
];
const docsToAudit = [
  join(repoRoot, "..", "docs", "homepage-concepts", "README.md"),
  join(repoRoot, "..", "docs", "homepage-concepts", "prompts.md"),
  join(repoRoot, "..", "docs", "qa_inquiry.md"),
];

test("active identity surfaces do not expose retired resume-builder framing or temporary app naming", () => {
  const runtimeOffenders = auditedFiles.flatMap((filePath) => {
    const source = readFileSync(filePath, "utf8");
    return [/resume builder/i, /<title>\s*resume-react\s*<\/title>/i]
      .filter((pattern) => pattern.test(source))
      .map((pattern) => `${filePath}: ${pattern}`);
  });

  const docOffenders = docsToAudit.flatMap((filePath) => {
    const source = readFileSync(filePath, "utf8");
    return [/resume builder/i]
      .filter((pattern) => pattern.test(source))
      .map((pattern) => `${filePath}: ${pattern}`);
  });

  assert.deepEqual([...runtimeOffenders, ...docOffenders], []);
});
