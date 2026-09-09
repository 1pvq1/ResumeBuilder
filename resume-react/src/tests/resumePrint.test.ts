import { strict as assert } from "node:assert";
import { test } from "node:test";
import { getResumeProfile } from "../content/resumes";
import { getVisibleResumePrintSections } from "../features/resume/mappers/resumePrint.mapper";
import { toRenderableProfile } from "../features/resume/mappers/resumeRender.mapper";
import { RESUME_PAPER, resolvePaperZoom } from "../features/resume/paper/resumePaper";
import { normalizeResumeEditorPreferences } from "../app/preferences/storage/normalization";

test("print contents include only visible resume sections in configured order", () => {
  const profile = getResumeProfile("general");
  assert.ok(profile);

  const resume = toRenderableProfile(profile);
  assert.deepEqual(
    getVisibleResumePrintSections(resume).map((section) => section.id),
    ["about", "skills", "projects", "experience", "education", "certificates"],
  );

  assert.deepEqual(
    getVisibleResumePrintSections({
      ...resume,
      sectionVisibility: { about: true, skills: false, projects: true, experience: false, education: true, certificates: false },
    }).map((section) => section.id),
    ["about", "projects", "education"],
  );
});

test("paper zoom changes magnification without changing A4 geometry", () => {
  assert.equal(RESUME_PAPER.width, 210);
  assert.equal(RESUME_PAPER.height, 297);
  assert.equal(resolvePaperZoom("100", 300, 500), 1);
  assert.equal(resolvePaperZoom("125", 300, 500), 1.25);
  assert.equal(resolvePaperZoom("50", 300, 500), 0.5);
  assert.ok(resolvePaperZoom("fit-page", 900, 600) < resolvePaperZoom("fit-width", 900, 600));
  assert.ok(resolvePaperZoom("fit-width", 0, 0) > 0);
});

test("preview preferences normalize independently of document content", () => {
  const defaults = normalizeResumeEditorPreferences(null);
  assert.equal(defaults.previewLayout, "default");
  assert.equal(defaults.previewZoom, "fit-width");
  const valid = normalizeResumeEditorPreferences({ previewLayout: "a4", previewZoom: "75" });
  assert.equal(valid.previewLayout, "a4");
  assert.equal(valid.previewZoom, "75");
  const malformed = normalizeResumeEditorPreferences({ previewLayout: "landscape", previewZoom: -200 });
  assert.equal(malformed.previewLayout, "default");
  assert.equal(malformed.previewZoom, "fit-width");
});
