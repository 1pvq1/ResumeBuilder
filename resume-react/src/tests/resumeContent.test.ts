import { test } from "node:test";
import { strict as assert } from "node:assert";
import { getResumeProfile, normalizeResumeProfileId, resumeOrder } from "../content/resumes";
import { resumeRendererGlyphs, resumeSectionNav, resumeTemplates } from "../features/resume/config";
import { deriveResumeExpertise, toRenderableProfile } from "../features/resume/mappers/resumeRender.mapper";
import { defaultResumeDesignSettings } from "../features/resume/resumeDesign";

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

test("resume expertise derives a stable capped set of tags from skills data", () => {
  const profile = getResumeProfile("dev");

  assert.ok(profile);

  const expertise = deriveResumeExpertise(toRenderableProfile(profile));

  assert.ok(expertise.length > 0);
  assert.ok(expertise.length <= 8);
  assert.equal(new Set(expertise.map((item) => item.toLowerCase())).size, expertise.length);
});

test("resume renderer glyph map covers the section and inline markers used by the viewer", () => {
  assert.deepEqual(
    Object.keys(resumeRendererGlyphs).sort(),
    ["aboutProfile", "certificates", "education", "experience", "projectTech", "projects", "skills", "skillTags"].sort(),
  );
});

test("built-in resume render model carries the default design settings", () => {
  const profile = getResumeProfile("general");

  assert.ok(profile);
  assert.deepEqual(toRenderableProfile(profile).design, defaultResumeDesignSettings);
});
