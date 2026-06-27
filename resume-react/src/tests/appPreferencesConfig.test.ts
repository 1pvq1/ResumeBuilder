import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  cyberpunkAccentOptions,
  cyberpunkButtonOptions,
  cyberpunkTimelineConnectorOptions,
  cyberpunkTimelineDensityOptions,
  cyberpunkTimelineDetailsOptions,
  cyberpunkTimelineLayoutOptions,
  cyberpunkTimelineMarkerOptions,
  cyberpunkTimelineMotionOptions,
  cyberpunkTimelineOptions,
  settingsSections,
  themeOptions,
} from "../app/preferences/config";
import { timelineAppearanceControls, timelineMotionControls } from "../app/preferences/timelineSettingsConfig";

test("settings registry exposes the expected stable section ids", () => {
  assert.deepEqual(
    settingsSections.map((section) => section.id),
    ["mode", "appearance", "content", "motion"],
  );
});

test("theme options keep minimal as the default shared theme", () => {
  assert.equal(themeOptions[0]?.id, "minimal");
  assert.equal(themeOptions.length, 4);
});

test("cyberpunk preference registries keep the baseline preset first", () => {
  assert.equal(cyberpunkAccentOptions[0]?.id, "cyan-magenta");
  assert.equal(cyberpunkButtonOptions[0]?.id, "baseline");
});

test("timeline registry exposes its presets and independent configuration controls", () => {
  assert.deepEqual(cyberpunkTimelineOptions.map((option) => option.id), ["node-link", "checkpoint", "arrow-strip", "signal-rail"]);
  assert.deepEqual(cyberpunkTimelineLayoutOptions.map((option) => option.id), ["rail", "alternating"]);
  assert.deepEqual(cyberpunkTimelineDensityOptions.map((option) => option.id), ["compact", "comfortable", "spacious"]);
  assert.deepEqual(cyberpunkTimelineMarkerOptions.map((option) => option.id), ["node", "hex", "diamond"]);
  assert.deepEqual(cyberpunkTimelineConnectorOptions.map((option) => option.id), ["solid", "segmented", "beam"]);
  assert.deepEqual(cyberpunkTimelineMotionOptions.map((option) => option.id), ["still", "signal-sweep"]);
  assert.deepEqual(cyberpunkTimelineDetailsOptions.map((option) => option.id), ["expanded", "collapsible"]);
});

test("timeline settings split appearance controls from motion controls", () => {
  assert.deepEqual(
    timelineAppearanceControls.map((control) => control.key),
    ["presetId", "layoutId", "densityId", "markerId", "connectorId", "detailsMode"],
  );
  assert.deepEqual(timelineMotionControls.map((control) => control.key), ["motionId"]);
});
