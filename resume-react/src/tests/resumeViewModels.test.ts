import { test } from "node:test";
import { strict as assert } from "node:assert";
import { defaultResumeEditorMode, defaultResumeEditorSurfaceMode } from "../features/resume/resume.constants";
import { calculateBoundaryAwareScrollTarget } from "../features/resume/components/editor/ResumeEditorShell";
import {
  deriveResumeSaveState,
  moveItem,
  removeItem,
  updateResumeDesignSetting,
  updateStringList,
} from "../features/resume/viewmodels/useResumeDocumentEditorViewModel";
import { defaultResumeDesignSettings } from "../features/resume/resumeDesign";
import { resolveRequestedTemplateId } from "../features/resume/viewmodels/useResumeCreateViewModel";
import { createBlankResume } from "../features/resume/application/resumeDocument.service";
import { useResumeDocumentViewerViewModel } from "../features/resume/viewmodels/useResumeDocumentViewerViewModel";
import { resolveFocusedResumeSectionId } from "../features/resume/viewmodels/useResumeEditorWorkspaceCoordinator";
import { useResumeTemplateViewerViewModel } from "../features/resume/viewmodels/useResumeTemplateViewerViewModel";
import { readResumeWorkspaceNotice } from "../features/resume/viewmodels/useResumeWorkspaceViewModel";

test("workspace notice extraction only accepts the expected state shape", () => {
  assert.equal(readResumeWorkspaceNotice(undefined), null);
  assert.equal(readResumeWorkspaceNotice({}), null);
  assert.equal(readResumeWorkspaceNotice({ resumeNotice: "Draft deleted." }), "Draft deleted.");
});

test("create route resolves only supported template ids", () => {
  assert.equal(resolveRequestedTemplateId(null), undefined);
  assert.equal(resolveRequestedTemplateId("general"), "general");
  assert.equal(resolveRequestedTemplateId("sec"), "security");
  assert.equal(resolveRequestedTemplateId("android"), "android");
  assert.equal(resolveRequestedTemplateId("apps"), "applications");
  assert.equal(resolveRequestedTemplateId("red-team"), "pentest");
  assert.equal(resolveRequestedTemplateId("unknown"), undefined);
});

test("template viewer view-model resolves canonical and invalid paths", () => {
  assert.equal(useResumeTemplateViewerViewModel("sec").redirectTo, "/resume/security");
  assert.equal(useResumeTemplateViewerViewModel("invalid").redirectTo, "/resume");
  assert.equal(useResumeTemplateViewerViewModel("dev").resume?.id, "dev");
  assert.equal(useResumeTemplateViewerViewModel("android").resume?.id, "android");
});

test("document viewer view-model returns a missing-draft redirect when no stored draft exists", () => {
  const result = useResumeDocumentViewerViewModel("missing-draft");

  assert.equal(result.redirectTo, "/resume");
  assert.deepEqual(result.redirectState, { resumeNotice: "The requested resume draft could not be found." });
});

test("editor helper functions preserve reorder and autosave semantics", () => {
  assert.equal(defaultResumeEditorSurfaceMode, "form");
  assert.equal(defaultResumeEditorMode, "data");
  assert.equal(deriveResumeSaveState("same", "same"), "saved");
  assert.equal(deriveResumeSaveState("before", "after"), "unsaved");
  assert.deepEqual(moveItem(["a", "b", "c"], 1, -1), ["b", "a", "c"]);
  assert.deepEqual(removeItem(["a", "b", "c"], 1), ["a", "c"]);
  assert.deepEqual(updateStringList(["a", "b"], 1, "beta"), ["a", "beta"]);
  assert.deepEqual(
    updateResumeDesignSetting(defaultResumeDesignSettings, "contentWidth", "wide"),
    { ...defaultResumeDesignSettings, contentWidth: "wide" },
  );
});

test("focused resume section falls back to the first visible section", () => {
  const draft = createBlankResume();
  draft.sectionVisibility.about = false;
  draft.sectionVisibility.skills = true;

  assert.equal(resolveFocusedResumeSectionId("about", draft), "skills");
  assert.equal(resolveFocusedResumeSectionId("projects", draft), "projects");
});

test("boundary-aware split syncing delays shorter panes until boundaries align", () => {
  assert.equal(calculateBoundaryAwareScrollTarget(120, 600, 200), 0);
  assert.equal(calculateBoundaryAwareScrollTarget(450, 600, 200), 50);
  assert.equal(calculateBoundaryAwareScrollTarget(150, 300, 600), 300);
});
