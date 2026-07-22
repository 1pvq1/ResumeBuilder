import { test } from "node:test";
import { strict as assert } from "node:assert";
import { createBlankResumeDocument } from "../features/resume/infrastructure/resumeDocuments/factories";
import { normalizeResumeDocument } from "../features/resume/infrastructure/resumeDocuments/normalize";

test("resume document normalization restores missing nested arrays and keeps invalid payloads out", () => {
  const blank = createBlankResumeDocument("Draft");

  const normalized = normalizeResumeDocument({
    ...blank,
    skills: null,
    projects: undefined,
    experience: [{ company: "Acme", role: 42 }],
  });

  assert.ok(normalized);
  assert.deepEqual(normalized?.skills, []);
  assert.deepEqual(normalized?.projects, []);
  assert.equal(normalized?.experience[0]?.company, "Acme");
  assert.equal(normalized?.experience[0]?.role, "");
  assert.equal(normalizeResumeDocument(null), null);
});
