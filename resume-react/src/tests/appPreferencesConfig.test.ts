import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  appearanceDensityOptions,
  cornerStyleOptions,
  cyberpunkAccentOptions,
  cyberpunkButtonOptions,
  cyberpunkTimelineConnectorOptions,
  cyberpunkTimelineDensityOptions,
  cyberpunkTimelineDetailsOptions,
  cyberpunkTimelineLayoutOptions,
  cyberpunkTimelineMarkerOptions,
  cyberpunkTimelineMotionOptions,
  cyberpunkTimelineOptions,
  elevationStyleOptions,
  feedbackMotionOptions,
  featuredNavPairStyleOptions,
  homeHeroPresetOptions,
  homeLayoutPresetOptions,
  homeProjectDisplayOptions,
  homeVisualPresetOptions,
  homeWritingDisplayOptions,
  interactionStyleOptions,
  languageOptions,
  motionProfileOptions,
  screenLayoutModeOptions,
  settingsSections,
  surfaceStyleOptions,
  themeOptions,
  transitionStyleOptions,
} from "../app/preferences/config";
import { timelineAppearanceControls, timelineMotionControls } from "../app/preferences/timelineSettingsConfig";

test("settings registry exposes the expected stable section ids", () => {
  assert.deepEqual(
    settingsSections.map((section) => section.id),
    ["mode", "appearance", "home", "content", "motion"],
  );
});

test("theme options keep minimal as the default shared theme", () => {
  assert.equal(themeOptions[0]?.id, "minimal");
  assert.equal(themeOptions.length, 4);
});

test("language options expose the supported interface locales", () => {
  assert.deepEqual(languageOptions.map((option) => option.id), ["en", "zh", "fr", "ru"]);
  assert.equal(languageOptions[1]?.label, "中文");
  assert.equal(languageOptions[2]?.label, "Français");
  assert.equal(languageOptions[3]?.label, "Русский");
});

test("cyberpunk preference registries keep the baseline preset first", () => {
  assert.equal(cyberpunkAccentOptions[0]?.id, "cyan-magenta");
  assert.equal(cyberpunkButtonOptions[0]?.id, "baseline");
});

test("shared appearance and motion registries expose bounded presets", () => {
  assert.deepEqual(appearanceDensityOptions.map((option) => option.id), ["compact", "balanced", "spacious", "presentation"]);
  assert.deepEqual(surfaceStyleOptions.map((option) => option.id), ["clean", "layered", "glass", "editorial"]);
  assert.deepEqual(cornerStyleOptions.map((option) => option.id), ["sharp", "soft", "rounded", "geometric"]);
  assert.deepEqual(elevationStyleOptions.map((option) => option.id), ["flat", "raised", "floating", "ambient"]);
  assert.deepEqual(interactionStyleOptions.map((option) => option.id), ["quiet", "responsive", "expressive"]);
  assert.deepEqual(motionProfileOptions.map((option) => option.id), ["none", "subtle", "smooth", "expressive"]);
  assert.deepEqual(transitionStyleOptions.map((option) => option.id), ["fade", "slide", "scale", "reveal"]);
  assert.deepEqual(feedbackMotionOptions.map((option) => option.id), ["none", "pulse", "slide", "emphasis"]);
  assert.deepEqual(featuredNavPairStyleOptions.map((option) => option.id), ["bridge", "capsule", "split-frame"]);
  assert.deepEqual(screenLayoutModeOptions.map((option) => option.id), ["auto", "portrait", "landscape"]);
});

test("home registries expose stable layout and display presets", () => {
  assert.deepEqual(homeLayoutPresetOptions.map((option) => option.id), ["showcase", "editorial", "dashboard", "compact"]);
  assert.deepEqual(homeHeroPresetOptions.map((option) => option.id), ["profile-led", "statement-led", "visual-led"]);
  assert.deepEqual(homeVisualPresetOptions.map((option) => option.id), ["profile-matrix", "competency-radar", "capability-map", "impact-grid"]);
  assert.deepEqual(homeProjectDisplayOptions.map((option) => option.id), ["feature-cards", "dense-list", "spotlight"]);
  assert.deepEqual(homeWritingDisplayOptions.map((option) => option.id), ["compact", "stacked", "hidden"]);
});

test("timeline registry exposes its presets and independent configuration controls", () => {
  assert.deepEqual(cyberpunkTimelineOptions.map((option) => option.id), ["node-link", "checkpoint", "arrow-strip", "signal-rail", "milestone-cards", "terminal-log", "process-map"]);
  assert.deepEqual(cyberpunkTimelineLayoutOptions.map((option) => option.id), ["rail", "alternating", "stacked", "compact-thread"]);
  assert.deepEqual(cyberpunkTimelineDensityOptions.map((option) => option.id), ["compact", "comfortable", "spacious"]);
  assert.deepEqual(cyberpunkTimelineMarkerOptions.map((option) => option.id), ["node", "hex", "diamond", "ring", "bracket", "index"]);
  assert.deepEqual(cyberpunkTimelineConnectorOptions.map((option) => option.id), ["solid", "segmented", "beam", "dotted", "gradient", "circuit"]);
  assert.deepEqual(cyberpunkTimelineMotionOptions.map((option) => option.id), ["still", "signal-sweep", "node-pulse", "panel-reveal", "scan-cascade", "data-flow"]);
  assert.deepEqual(cyberpunkTimelineDetailsOptions.map((option) => option.id), ["expanded", "collapsible"]);
});

test("timeline settings split appearance controls from motion controls", () => {
  assert.deepEqual(
    timelineAppearanceControls.map((control) => control.key),
    ["presetId", "layoutId", "densityId", "markerId", "connectorId", "detailsMode"],
  );
  assert.deepEqual(timelineMotionControls.map((control) => control.key), ["motionId"]);
});
