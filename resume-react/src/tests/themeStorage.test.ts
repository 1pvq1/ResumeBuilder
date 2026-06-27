import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  APP_PREFERENCES_STORAGE_KEY,
  DEFAULT_APP_PREFERENCES,
  LEGACY_APP_PREFERENCES_STORAGE_KEY,
  coerceAppMode,
  getDarknessForModeSwitch,
  getModeForDarkness,
  readAppPreferences,
  writeAppPreferences,
  type PreferencesStorage,
} from "../app/preferences/storage";
import { getCyberpunkScopeAttributes } from "../app/preferences/themeScope";

function createMemoryStorage(seed: Record<string, string> = {}): PreferencesStorage & { snapshot: () => Record<string, string> } {
  const store = new Map(Object.entries(seed));

  return {
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
    removeItem(key: string) {
      store.delete(key);
    },
    snapshot() {
      return Object.fromEntries(store.entries());
    },
  };
}

test("preferences storage falls back to defaults when empty", () => {
  assert.deepEqual(readAppPreferences(createMemoryStorage()), DEFAULT_APP_PREFERENCES);
});

test("preferences storage persists and restores the consolidated object", () => {
  const storage = createMemoryStorage();
  writeAppPreferences(
    {
      themeId: "cyberpunk",
      mode: "dark",
      darkness: 82,
      appMode: "view",
      utilityButtonDisplay: "labels",
      blogContentManifestPath: "/blog-content/manifest.json",
      cyberpunk: {
        accentSchemeId: "violet-cyan",
        navigationPresetId: "segmented",
        buttonPresetId: "pulse",
        fieldPresetId: "scanner",
        togglePresetId: "halo",
        sliderPresetId: "segmented",
        avatarPresetId: "hex",
        tagPresetId: "angular",
        progressPresetId: "radial",
        cardPresetId: "profile",
        timelinePresetId: "checkpoint",
        timelineLayoutId: "alternating",
        timelineDensityId: "spacious",
        timelineMarkerId: "hex",
        timelineConnectorId: "beam",
        timelineMotionId: "signal-sweep",
        timelineDetailsMode: "collapsible",
        timelineOverrides: {
          blog: { layoutId: "rail", detailsMode: "expanded" },
        },
        feedbackPresetId: "toast",
      },
    },
    storage,
  );
  assert.deepEqual(readAppPreferences(storage), {
    themeId: "cyberpunk",
    mode: "dark",
    darkness: 82,
    appMode: "view",
    utilityButtonDisplay: "labels",
    blogContentManifestPath: "/blog-content/manifest.json",
    cyberpunk: {
      accentSchemeId: "violet-cyan",
      navigationPresetId: "segmented",
      buttonPresetId: "pulse",
      fieldPresetId: "scanner",
      togglePresetId: "halo",
      sliderPresetId: "segmented",
      avatarPresetId: "hex",
      tagPresetId: "angular",
      progressPresetId: "radial",
      cardPresetId: "profile",
      timelinePresetId: "checkpoint",
      timelineLayoutId: "alternating",
      timelineDensityId: "spacious",
      timelineMarkerId: "hex",
      timelineConnectorId: "beam",
      timelineMotionId: "signal-sweep",
      timelineDetailsMode: "collapsible",
      timelineOverrides: {
        blog: { layoutId: "rail", detailsMode: "expanded" },
      },
      feedbackPresetId: "toast",
    },
  });
  assert.deepEqual(JSON.parse(storage.snapshot()[APP_PREFERENCES_STORAGE_KEY] ?? "{}"), {
    themeId: "cyberpunk",
    mode: "dark",
    darkness: 82,
    appMode: "view",
    utilityButtonDisplay: "labels",
    blogContentManifestPath: "/blog-content/manifest.json",
    cyberpunk: {
      accentSchemeId: "violet-cyan",
      navigationPresetId: "segmented",
      buttonPresetId: "pulse",
      fieldPresetId: "scanner",
      togglePresetId: "halo",
      sliderPresetId: "segmented",
      avatarPresetId: "hex",
      tagPresetId: "angular",
      progressPresetId: "radial",
      cardPresetId: "profile",
      timelinePresetId: "checkpoint",
      timelineLayoutId: "alternating",
      timelineDensityId: "spacious",
      timelineMarkerId: "hex",
      timelineConnectorId: "beam",
      timelineMotionId: "signal-sweep",
      timelineDetailsMode: "collapsible",
      timelineOverrides: {
        blog: { layoutId: "rail", detailsMode: "expanded" },
      },
      feedbackPresetId: "toast",
    },
  });
});

test("preferences storage migrates the v1 consolidated object into v2 with default cyberpunk variants", () => {
  const storage = createMemoryStorage({
    [LEGACY_APP_PREFERENCES_STORAGE_KEY]: JSON.stringify({
      themeId: "cyberpunk",
      mode: "dark",
      darkness: 70,
      appMode: "view",
    }),
  });

  assert.deepEqual(readAppPreferences(storage), {
    themeId: "cyberpunk",
    mode: "dark",
    darkness: 70,
    appMode: "view",
    utilityButtonDisplay: "icons",
    blogContentManifestPath: "",
    cyberpunk: DEFAULT_APP_PREFERENCES.cyberpunk,
  });
});

test("legacy Cyberpunk preferences receive the new timeline defaults", () => {
  const storage = createMemoryStorage({
    [APP_PREFERENCES_STORAGE_KEY]: JSON.stringify({
      themeId: "cyberpunk",
      mode: "dark",
      darkness: 70,
      appMode: "view",
      cyberpunk: { timelinePresetId: "signal-rail", timelineLayoutId: "invalid" },
    }),
  });

  const preferences = readAppPreferences(storage);
  assert.equal(preferences.cyberpunk.timelinePresetId, "signal-rail");
  assert.equal(preferences.cyberpunk.timelineLayoutId, "rail");
  assert.equal(preferences.cyberpunk.timelineDetailsMode, "expanded");
});

test("theme scope exposes each timeline preference", () => {
  const attributes = getCyberpunkScopeAttributes({
    ...DEFAULT_APP_PREFERENCES.cyberpunk,
    timelineLayoutId: "alternating",
    timelineDensityId: "spacious",
    timelineMarkerId: "diamond",
    timelineConnectorId: "beam",
    timelineMotionId: "signal-sweep",
    timelineDetailsMode: "collapsible",
  });

  assert.equal(attributes["data-cp-timeline-layout"], "alternating");
  assert.equal(attributes["data-cp-timeline-density"], "spacious");
  assert.equal(attributes["data-cp-timeline-marker"], "diamond");
  assert.equal(attributes["data-cp-timeline-connector"], "beam");
  assert.equal(attributes["data-cp-timeline-motion"], "signal-sweep");
  assert.equal(attributes["data-cp-timeline-details"], "collapsible");
});

test("preferences storage migrates legacy theme keys into the new shape", () => {
  const storage = createMemoryStorage({ "platform-theme": "material", "platform-color-mode": "dark" });
  assert.deepEqual(readAppPreferences(storage), {
    themeId: "material",
    mode: "dark",
    darkness: 72,
    appMode: "view",
    utilityButtonDisplay: "icons",
    blogContentManifestPath: "",
    cyberpunk: DEFAULT_APP_PREFERENCES.cyberpunk,
  });
});

test("stored mode stays authoritative when darkness is low", () => {
  const storage = createMemoryStorage({
    "platform-theme": "cyberpunk",
    "platform-color-mode": "dark",
    "platform-theme-darkness": "12",
  });
  assert.deepEqual(readAppPreferences(storage), {
    themeId: "cyberpunk",
    mode: "dark",
    darkness: 12,
    appMode: "view",
    utilityButtonDisplay: "icons",
    blogContentManifestPath: "",
    cyberpunk: DEFAULT_APP_PREFERENCES.cyberpunk,
  });
});

test("darkness thresholds map to the expected palette mode", () => {
  assert.equal(getModeForDarkness(0), "light");
  assert.equal(getModeForDarkness(54), "light");
  assert.equal(getModeForDarkness(55), "dark");
  assert.equal(getModeForDarkness(100), "dark");
});

test("mode switching keeps darkness in a sensible range for each color mode", () => {
  assert.equal(getDarknessForModeSwitch(12, "dark"), 72);
  assert.equal(getDarknessForModeSwitch(88, "light"), 16);
  assert.equal(getDarknessForModeSwitch(44, "light"), 44);
});

test("edit mode is coerced off outside development builds", () => {
  assert.equal(coerceAppMode("edit", false), "view");
  assert.equal(coerceAppMode("edit", true), "edit");
  assert.equal(coerceAppMode("view", false), "view");
});
