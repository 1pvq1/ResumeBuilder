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
import { getCyberpunkScopeAttributes, getThemeScopeProps } from "../app/preferences/themeScope";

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

test("preferences storage restores the supported French and Russian locales", () => {
  for (const locale of ["fr", "ru"] as const) {
    const storage = createMemoryStorage({
      [APP_PREFERENCES_STORAGE_KEY]: JSON.stringify({ locale }),
    });

    assert.equal(readAppPreferences(storage).locale, locale);
  }
});

test("preferences storage persists and restores the consolidated object", () => {
  const storage = createMemoryStorage();
  writeAppPreferences(
    {
      locale: "zh",
      themeId: "cyberpunk",
      mode: "dark",
      darkness: 82,
      appMode: "view",
      identity: {
        mode: "resume-candidate",
        placeholderFamilyId: "technical",
        selectedResumeNameCandidateId: "resume-draft:custom-1:formatted",
        customDisplayName: "Operator Zero",
        nickname: "Oz",
      },
      utilityButtonDisplay: "labels",
      appearanceDensity: "presentation",
      surfaceStyle: "glass",
      cornerStyle: "geometric",
      elevationStyle: "ambient",
      interactionStyle: "expressive",
      motionProfile: "smooth",
      transitionStyle: "reveal",
      feedbackMotion: "emphasis",
      featuredNavPairStyle: "split-frame",
      screenLayoutMode: "landscape",
      home: {
        layoutPresetId: "dashboard",
        heroPresetId: "visual-led",
        visualPresetId: "competency-radar",
        projectDisplayId: "spotlight",
        writingDisplayId: "stacked",
        content: {
          tagline: "Systems for technical storytelling",
          introduction: "A focused homepage introduction override.",
          contactLead: "Available for platform and product systems.",
        },
      },
      blogContentManifestPath: "/blog-content/manifest.json",
      portfolioContentManifestPath: "/portfolio-content/manifest.json",
      showcaseContentManifestPath: "/showcase-content/manifest.json",
      resumeEditor: {
        splitPaneRatio: 63,
        previewLayout: "default",
        previewZoom: "fit-width",
        entryLayout: "stacked",
        expandedRailGroupIds: DEFAULT_APP_PREFERENCES.resumeEditor.expandedRailGroupIds,
      },
      cyberpunk: {
        accentSchemeId: "ice-red",
        navigationPresetId: "glass-tabs",
        buttonPresetId: "outline-scan",
        fieldPresetId: "terminal",
        togglePresetId: "halo",
        sliderPresetId: "segmented",
        avatarPresetId: "hex",
        tagPresetId: "angular",
        progressPresetId: "radial",
        cardPresetId: "hologram",
        timelinePresetId: "terminal-log",
        timelineLayoutId: "compact-thread",
        timelineDensityId: "spacious",
        timelineMarkerId: "index",
        timelineConnectorId: "circuit",
        timelineMotionId: "data-flow",
        timelineDetailsMode: "collapsible",
        timelineOverrides: {
          blog: { layoutId: "stacked", markerId: "ring", motionId: "scan-cascade", detailsMode: "expanded" },
        },
        feedbackPresetId: "toast",
      },
    },
    storage,
  );
  assert.deepEqual(readAppPreferences(storage), {
    locale: "zh",
    themeId: "cyberpunk",
    mode: "dark",
    darkness: 82,
    appMode: "view",
    identity: {
      mode: "resume-candidate",
      placeholderFamilyId: "technical",
      selectedResumeNameCandidateId: "resume-draft:custom-1:formatted",
      customDisplayName: "Operator Zero",
      nickname: "Oz",
    },
    utilityButtonDisplay: "labels",
    appearanceDensity: "presentation",
    surfaceStyle: "glass",
    cornerStyle: "geometric",
    elevationStyle: "ambient",
    interactionStyle: "expressive",
    motionProfile: "smooth",
    transitionStyle: "reveal",
    feedbackMotion: "emphasis",
    featuredNavPairStyle: "split-frame",
    screenLayoutMode: "landscape",
    home: {
      layoutPresetId: "dashboard",
      heroPresetId: "visual-led",
      visualPresetId: "competency-radar",
      projectDisplayId: "spotlight",
      writingDisplayId: "stacked",
      content: {
        tagline: "Systems for technical storytelling",
        introduction: "A focused homepage introduction override.",
        contactLead: "Available for platform and product systems.",
      },
    },
    blogContentManifestPath: "/blog-content/manifest.json",
    portfolioContentManifestPath: "/portfolio-content/manifest.json",
    showcaseContentManifestPath: "/showcase-content/manifest.json",
    resumeEditor: {
      splitPaneRatio: 63,
      previewLayout: "default",
      previewZoom: "fit-width",
      entryLayout: "stacked",
      expandedRailGroupIds: DEFAULT_APP_PREFERENCES.resumeEditor.expandedRailGroupIds,
    },
    cyberpunk: {
      accentSchemeId: "ice-red",
      navigationPresetId: "glass-tabs",
      buttonPresetId: "outline-scan",
      fieldPresetId: "terminal",
      togglePresetId: "halo",
      sliderPresetId: "segmented",
      avatarPresetId: "hex",
      tagPresetId: "angular",
      progressPresetId: "radial",
      cardPresetId: "hologram",
      timelinePresetId: "terminal-log",
      timelineLayoutId: "compact-thread",
      timelineDensityId: "spacious",
      timelineMarkerId: "index",
      timelineConnectorId: "circuit",
      timelineMotionId: "data-flow",
      timelineDetailsMode: "collapsible",
      timelineOverrides: {
        blog: { layoutId: "stacked", markerId: "ring", motionId: "scan-cascade", detailsMode: "expanded" },
      },
      feedbackPresetId: "toast",
    },
  });
  assert.deepEqual(JSON.parse(storage.snapshot()[APP_PREFERENCES_STORAGE_KEY] ?? "{}"), {
    locale: "zh",
    themeId: "cyberpunk",
    mode: "dark",
    darkness: 82,
    appMode: "view",
    identity: {
      mode: "resume-candidate",
      placeholderFamilyId: "technical",
      selectedResumeNameCandidateId: "resume-draft:custom-1:formatted",
      customDisplayName: "Operator Zero",
      nickname: "Oz",
    },
    utilityButtonDisplay: "labels",
    appearanceDensity: "presentation",
    surfaceStyle: "glass",
    cornerStyle: "geometric",
    elevationStyle: "ambient",
    interactionStyle: "expressive",
    motionProfile: "smooth",
    transitionStyle: "reveal",
    feedbackMotion: "emphasis",
    featuredNavPairStyle: "split-frame",
    screenLayoutMode: "landscape",
    home: {
      layoutPresetId: "dashboard",
      heroPresetId: "visual-led",
      visualPresetId: "competency-radar",
      projectDisplayId: "spotlight",
      writingDisplayId: "stacked",
      content: {
        tagline: "Systems for technical storytelling",
        introduction: "A focused homepage introduction override.",
        contactLead: "Available for platform and product systems.",
      },
    },
    blogContentManifestPath: "/blog-content/manifest.json",
    portfolioContentManifestPath: "/portfolio-content/manifest.json",
    showcaseContentManifestPath: "/showcase-content/manifest.json",
    resumeEditor: {
      splitPaneRatio: 63,
      previewLayout: "default",
      previewZoom: "fit-width",
      entryLayout: "stacked",
      expandedRailGroupIds: DEFAULT_APP_PREFERENCES.resumeEditor.expandedRailGroupIds,
    },
    cyberpunk: {
      accentSchemeId: "ice-red",
      navigationPresetId: "glass-tabs",
      buttonPresetId: "outline-scan",
      fieldPresetId: "terminal",
      togglePresetId: "halo",
      sliderPresetId: "segmented",
      avatarPresetId: "hex",
      tagPresetId: "angular",
      progressPresetId: "radial",
      cardPresetId: "hologram",
      timelinePresetId: "terminal-log",
      timelineLayoutId: "compact-thread",
      timelineDensityId: "spacious",
      timelineMarkerId: "index",
      timelineConnectorId: "circuit",
      timelineMotionId: "data-flow",
      timelineDetailsMode: "collapsible",
      timelineOverrides: {
        blog: { layoutId: "stacked", markerId: "ring", motionId: "scan-cascade", detailsMode: "expanded" },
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
    locale: DEFAULT_APP_PREFERENCES.locale,
    themeId: "cyberpunk",
    mode: "dark",
    darkness: 70,
    appMode: "view",
    identity: DEFAULT_APP_PREFERENCES.identity,
    utilityButtonDisplay: "icons",
    appearanceDensity: DEFAULT_APP_PREFERENCES.appearanceDensity,
    surfaceStyle: DEFAULT_APP_PREFERENCES.surfaceStyle,
    cornerStyle: DEFAULT_APP_PREFERENCES.cornerStyle,
    elevationStyle: DEFAULT_APP_PREFERENCES.elevationStyle,
    interactionStyle: DEFAULT_APP_PREFERENCES.interactionStyle,
    motionProfile: DEFAULT_APP_PREFERENCES.motionProfile,
    transitionStyle: DEFAULT_APP_PREFERENCES.transitionStyle,
    feedbackMotion: DEFAULT_APP_PREFERENCES.feedbackMotion,
    featuredNavPairStyle: DEFAULT_APP_PREFERENCES.featuredNavPairStyle,
    screenLayoutMode: DEFAULT_APP_PREFERENCES.screenLayoutMode,
    home: DEFAULT_APP_PREFERENCES.home,
    blogContentManifestPath: "",
    portfolioContentManifestPath: "",
    showcaseContentManifestPath: "",
    resumeEditor: DEFAULT_APP_PREFERENCES.resumeEditor,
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

test("invalid shared preferences normalize back to defaults", () => {
  const storage = createMemoryStorage({
    [APP_PREFERENCES_STORAGE_KEY]: JSON.stringify({
      themeId: "fluent",
      appearanceDensity: "crowded",
      surfaceStyle: "custom-css",
      cornerStyle: "pill",
      elevationStyle: "deep",
      interactionStyle: "noisy",
      motionProfile: "extreme",
      transitionStyle: "spin",
      feedbackMotion: "shake",
      featuredNavPairStyle: "braided",
      screenLayoutMode: "cinema",
      home: {
        layoutPresetId: "freeform",
        heroPresetId: "immersive",
        visualPresetId: "unbounded",
        projectDisplayId: "carousel",
        writingDisplayId: "marquee",
        content: {
          tagline: 42,
          introduction: "  Custom intro  ",
          contactLead: null,
        },
      },
      resumeEditor: {
        splitPaneRatio: 99,
        entryLayout: "unbounded",
      },
    }),
  });

  const preferences = readAppPreferences(storage);
  assert.equal(preferences.appearanceDensity, DEFAULT_APP_PREFERENCES.appearanceDensity);
  assert.equal(preferences.surfaceStyle, DEFAULT_APP_PREFERENCES.surfaceStyle);
  assert.equal(preferences.cornerStyle, DEFAULT_APP_PREFERENCES.cornerStyle);
  assert.equal(preferences.elevationStyle, DEFAULT_APP_PREFERENCES.elevationStyle);
  assert.equal(preferences.interactionStyle, DEFAULT_APP_PREFERENCES.interactionStyle);
  assert.equal(preferences.motionProfile, DEFAULT_APP_PREFERENCES.motionProfile);
  assert.equal(preferences.transitionStyle, DEFAULT_APP_PREFERENCES.transitionStyle);
  assert.equal(preferences.feedbackMotion, DEFAULT_APP_PREFERENCES.feedbackMotion);
  assert.equal(preferences.featuredNavPairStyle, DEFAULT_APP_PREFERENCES.featuredNavPairStyle);
  assert.equal(preferences.screenLayoutMode, DEFAULT_APP_PREFERENCES.screenLayoutMode);
  assert.deepEqual(preferences.resumeEditor, {
    splitPaneRatio: 68,
    previewLayout: "default",
    previewZoom: "fit-width",
    entryLayout: DEFAULT_APP_PREFERENCES.resumeEditor.entryLayout,
    expandedRailGroupIds: DEFAULT_APP_PREFERENCES.resumeEditor.expandedRailGroupIds,
  });
  assert.deepEqual(preferences.home, {
    ...DEFAULT_APP_PREFERENCES.home,
    content: {
      tagline: "",
      introduction: "Custom intro",
      contactLead: "",
    },
  });
});

test("resume editor rail groups normalize known ids and discard invalid entries", () => {
  const storage = createMemoryStorage({
    [APP_PREFERENCES_STORAGE_KEY]: JSON.stringify({
      resumeEditor: {
        splitPaneRatio: 56,
        entryLayout: "adaptive",
        expandedRailGroupIds: ["look-appearance", "invalid", "data-sections", "look-appearance"],
      },
    }),
  });

  assert.deepEqual(readAppPreferences(storage).resumeEditor.expandedRailGroupIds, ["look-appearance", "data-sections"]);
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

test("theme scope exposes shared ui preference attributes", () => {
  const props = getThemeScopeProps({
    ...DEFAULT_APP_PREFERENCES,
    appearanceDensity: "compact",
    surfaceStyle: "layered",
    cornerStyle: "sharp",
    elevationStyle: "flat",
    interactionStyle: "quiet",
    motionProfile: "none",
    transitionStyle: "slide",
    feedbackMotion: "slide",
    featuredNavPairStyle: "capsule",
    screenLayoutMode: "portrait",
    home: {
      ...DEFAULT_APP_PREFERENCES.home,
      layoutPresetId: "editorial",
      heroPresetId: "statement-led",
      visualPresetId: "capability-map",
      projectDisplayId: "dense-list",
      writingDisplayId: "hidden",
    },
  });

  assert.equal(props["data-ui-density"], "compact");
  assert.equal(props["data-ui-surface"], "layered");
  assert.equal(props["data-ui-corners"], "sharp");
  assert.equal(props["data-ui-elevation"], "flat");
  assert.equal(props["data-ui-interaction"], "quiet");
  assert.equal(props["data-ui-motion"], "none");
  assert.equal(props["data-ui-transition"], "slide");
  assert.equal(props["data-ui-feedback-motion"], "slide");
  assert.equal(props["data-ui-featured-nav-pair"], "capsule");
  assert.equal(props["data-ui-layout"], "portrait");
  assert.equal(props["data-home-layout"], "editorial");
  assert.equal(props["data-home-hero"], "statement-led");
  assert.equal(props["data-home-visual"], "capability-map");
  assert.equal(props["data-home-projects"], "dense-list");
  assert.equal(props["data-home-writing"], "hidden");
});

test("preferences storage migrates legacy theme keys into the new shape", () => {
  const storage = createMemoryStorage({ "platform-theme": "material", "platform-color-mode": "dark" });
  assert.deepEqual(readAppPreferences(storage), {
    locale: DEFAULT_APP_PREFERENCES.locale,
    themeId: "material",
    mode: "dark",
    darkness: 72,
    appMode: "view",
    identity: DEFAULT_APP_PREFERENCES.identity,
    utilityButtonDisplay: "icons",
    appearanceDensity: DEFAULT_APP_PREFERENCES.appearanceDensity,
    surfaceStyle: DEFAULT_APP_PREFERENCES.surfaceStyle,
    cornerStyle: DEFAULT_APP_PREFERENCES.cornerStyle,
    elevationStyle: DEFAULT_APP_PREFERENCES.elevationStyle,
    interactionStyle: DEFAULT_APP_PREFERENCES.interactionStyle,
    motionProfile: DEFAULT_APP_PREFERENCES.motionProfile,
    transitionStyle: DEFAULT_APP_PREFERENCES.transitionStyle,
    feedbackMotion: DEFAULT_APP_PREFERENCES.feedbackMotion,
    featuredNavPairStyle: DEFAULT_APP_PREFERENCES.featuredNavPairStyle,
    screenLayoutMode: DEFAULT_APP_PREFERENCES.screenLayoutMode,
    home: DEFAULT_APP_PREFERENCES.home,
    blogContentManifestPath: "",
    portfolioContentManifestPath: "",
    showcaseContentManifestPath: "",
    resumeEditor: DEFAULT_APP_PREFERENCES.resumeEditor,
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
    locale: DEFAULT_APP_PREFERENCES.locale,
    themeId: "cyberpunk",
    mode: "dark",
    darkness: 12,
    appMode: "view",
    identity: DEFAULT_APP_PREFERENCES.identity,
    utilityButtonDisplay: "icons",
    appearanceDensity: DEFAULT_APP_PREFERENCES.appearanceDensity,
    surfaceStyle: DEFAULT_APP_PREFERENCES.surfaceStyle,
    cornerStyle: DEFAULT_APP_PREFERENCES.cornerStyle,
    elevationStyle: DEFAULT_APP_PREFERENCES.elevationStyle,
    interactionStyle: DEFAULT_APP_PREFERENCES.interactionStyle,
    motionProfile: DEFAULT_APP_PREFERENCES.motionProfile,
    transitionStyle: DEFAULT_APP_PREFERENCES.transitionStyle,
    feedbackMotion: DEFAULT_APP_PREFERENCES.feedbackMotion,
    featuredNavPairStyle: DEFAULT_APP_PREFERENCES.featuredNavPairStyle,
    screenLayoutMode: DEFAULT_APP_PREFERENCES.screenLayoutMode,
    home: DEFAULT_APP_PREFERENCES.home,
    blogContentManifestPath: "",
    portfolioContentManifestPath: "",
    showcaseContentManifestPath: "",
    resumeEditor: DEFAULT_APP_PREFERENCES.resumeEditor,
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
