import { strict as assert } from "node:assert";
import { test } from "node:test";
import { resolveResumeBrandIcon } from "../features/resume/components/viewer/ResumeBrandIcon";
import { deriveResumeExpertiseFromSkills, normalizeResumeExpertise } from "../features/resume/resumeExpertise";

test("curated About expertise normalizes, deduplicates, and stays bounded", () => {
  assert.deepEqual(
    normalizeResumeExpertise([" React ", "react", "TypeScript", "", "Docker", "Kotlin", "Python", "Linux", "Figma", "FastAPI", "Overflow"]),
    ["React", "TypeScript", "Docker", "Kotlin", "Python", "Linux", "Figma", "FastAPI"],
  );

  assert.deepEqual(
    deriveResumeExpertiseFromSkills([
      { group: "Frontend", items: [{ title: "Web", list: ["React", "TypeScript"] }] },
      { group: "Platform", items: [{ title: "Runtime", list: ["React", "Docker"] }] },
    ]),
    ["React", "TypeScript", "Docker"],
  );
});

test("brand tag icons resolve only for curated technology labels", () => {
  assert.ok(resolveResumeBrandIcon("React"));
  assert.ok(resolveResumeBrandIcon("Jetpack Compose"));
  assert.equal(resolveResumeBrandIcon("Threat Analysis"), null);
});
