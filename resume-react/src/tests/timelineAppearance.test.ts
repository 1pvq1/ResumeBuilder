import { test } from "node:test";
import { strict as assert } from "node:assert";
import { DEFAULT_CYBERPUNK_PREFERENCES } from "../app/preferences/storage";
import { resolveTimelineAppearance, setTimelineAppearanceValue, resetTimelineAppearanceOverride } from "../app/preferences/timelineAppearance";

test("timeline module overrides merge with global appearance and can be reset", () => {
  const withBlogOverride = setTimelineAppearanceValue(DEFAULT_CYBERPUNK_PREFERENCES, "blog", "layoutId", "alternating");
  const withResumeOverride = setTimelineAppearanceValue(withBlogOverride, "resume", "detailsMode", "collapsible");

  assert.equal(resolveTimelineAppearance(withResumeOverride, "blog").layoutId, "alternating");
  assert.equal(resolveTimelineAppearance(withResumeOverride, "blog").detailsMode, "expanded");
  assert.equal(resolveTimelineAppearance(withResumeOverride, "resume").detailsMode, "collapsible");
  assert.equal(resetTimelineAppearanceOverride(withResumeOverride, "blog").timelineOverrides.blog, undefined);
});
