import { test } from "node:test";
import { strict as assert } from "node:assert";
import { getResumeProfile, normalizeResumeProfileId, resumeOrder } from "../content/resumes";
import { resumeSectionNav, resumeTemplates } from "../features/resume/config";

test("resume aliases normalize to canonical profile ids", () => {
  assert.equal(normalizeResumeProfileId(undefined), "general");
  assert.equal(normalizeResumeProfileId("sec"), "security");
  assert.equal(normalizeResumeProfileId("security"), "security");
  assert.equal(normalizeResumeProfileId("dev"), "dev");
  assert.equal(normalizeResumeProfileId("invalid"), null);
});

test("resume templates and content cover the three supported variants", () => {
  assert.deepEqual(resumeOrder, ["general", "security", "dev"]);
  assert.deepEqual(
    resumeTemplates.map((tab) => tab.id),
    ["general", "security", "dev"],
  );
});

test("resume section navigation contains the expected local anchors", () => {
  assert.deepEqual(
    resumeSectionNav.map((section) => section.id),
    ["about", "skills", "projects", "experience", "education", "certificates"],
  );
});

test("resume content lookup returns profile-specific data", () => {
  assert.match(getResumeProfile("general")?.about.name ?? "", /Lin An/);
  assert.match(getResumeProfile("security")?.about.title ?? "", /Security/i);
  assert.match(getResumeProfile("dev")?.about.title ?? "", /Engineer|Developer/i);
});
