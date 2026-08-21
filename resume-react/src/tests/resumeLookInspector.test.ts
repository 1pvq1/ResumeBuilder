import { strict as assert } from "node:assert";
import { test } from "node:test";
import { defaultResumeDesignSettings } from "../features/resume/resumeDesign";
import { resumeEditorLookNav } from "../features/resume/resume.constants";
import { countResumeAppearanceOverrides } from "../features/resume/components/editor/look/lookInspector.state";

test("Look inspector navigation keeps global groups separate from contextual overrides", () => {
  assert.deepEqual(
    resumeEditorLookNav.filter((item) => item.tab === "global").map((item) => item.id),
    ["editor-look-layout", "editor-look-content-layouts", "editor-look-components", "editor-look-tags", "editor-look-icons"],
  );
  assert.deepEqual(
    resumeEditorLookNav.filter((item) => item.tab === "section-overrides").map((item) => item.id),
    ["editor-look-section-overrides"],
  );
});

test("Look inspector summary counts only active section overrides", () => {
  assert.equal(countResumeAppearanceOverrides(defaultResumeDesignSettings), 0);
  assert.equal(countResumeAppearanceOverrides({
    ...defaultResumeDesignSettings,
    sectionAppearanceOverrides: {
      about: { tagDisplayMode: "icon", tagIconProvider: "brand" },
      projects: { iconProvider: "lucide" },
    },
  }), 2);
});
