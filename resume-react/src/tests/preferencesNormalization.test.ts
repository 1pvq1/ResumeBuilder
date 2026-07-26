import { test } from "node:test";
import { strict as assert } from "node:assert";
import { normalizeHomePreferences, normalizePlatformIdentityPreferences, normalizeScreenLayoutMode } from "../app/preferences/storage/normalization";

test("preferences normalization trims identity values and keeps placeholder mode as the safe default", () => {
  assert.deepEqual(
    normalizePlatformIdentityPreferences({
      mode: "custom",
      placeholderFamilyId: "technical",
      selectedResumeNameCandidateId: "  draft-1  ",
      customDisplayName: "  Operator Zero  ",
      nickname: "  Oz  ",
    }),
    {
      mode: "custom",
      placeholderFamilyId: "technical",
      selectedResumeNameCandidateId: "draft-1",
      customDisplayName: "Operator Zero",
      nickname: "Oz",
    },
  );

  assert.equal(normalizePlatformIdentityPreferences({ mode: "invalid" }).mode, "placeholder");
});

test("preferences normalization bounds homepage presets and trims copy overrides", () => {
  const normalized = normalizeHomePreferences({
    layoutPresetId: "dashboard",
    heroPresetId: "visual-led",
    visualPresetId: "impact-grid",
    projectDisplayId: "spotlight",
    writingDisplayId: "stacked",
    content: {
      tagline: "  Signals first  ",
      introduction: "  Hello world  ",
      contactLead: "  Reach out  ",
    },
  });

  assert.equal(normalized.layoutPresetId, "dashboard");
  assert.equal(normalized.content.tagline, "Signals first");
  assert.equal(normalized.content.introduction, "Hello world");
  assert.equal(normalized.content.contactLead, "Reach out");
});

test("preferences normalization bounds adaptive screen layout mode", () => {
  assert.equal(normalizeScreenLayoutMode("portrait"), "portrait");
  assert.equal(normalizeScreenLayoutMode("landscape"), "landscape");
  assert.equal(normalizeScreenLayoutMode("cinema"), "auto");
});
