import { test } from "node:test";
import { strict as assert } from "node:assert";
import { getThemeCssVariables } from "../shared/theme/tokens";
import {
  DEFAULT_THEME_PREFERENCE,
  getModeForDarkness,
  readThemePreference,
  writeThemePreference,
  type ThemeStorage,
} from "../shared/theme/storage";

function createMemoryStorage(seed: Record<string, string> = {}): ThemeStorage & { snapshot: () => Record<string, string> } {
  const store = new Map(Object.entries(seed));

  return {
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
    snapshot() {
      return Object.fromEntries(store.entries());
    },
  };
}

test("theme storage falls back to defaults when empty", () => {
  assert.deepEqual(readThemePreference(createMemoryStorage()), DEFAULT_THEME_PREFERENCE);
});

test("theme storage persists and restores preferences", () => {
  const storage = createMemoryStorage();
  writeThemePreference({ themeId: "cyberpunk", mode: "dark", darkness: 82 }, storage);
  assert.deepEqual(readThemePreference(storage), { themeId: "cyberpunk", mode: "dark", darkness: 82 });
});

test("theme storage backfills darkness from legacy mode-only state", () => {
  const storage = createMemoryStorage({ "platform-theme": "material", "platform-color-mode": "dark" });
  assert.deepEqual(readThemePreference(storage), { themeId: "material", mode: "dark", darkness: 72 });
});

test("stored mode stays authoritative when darkness is low", () => {
  const storage = createMemoryStorage({
    "platform-theme": "cyberpunk",
    "platform-color-mode": "dark",
    "platform-theme-darkness": "12",
  });
  assert.deepEqual(readThemePreference(storage), { themeId: "cyberpunk", mode: "dark", darkness: 12 });
});

test("darkness thresholds map to the expected palette mode", () => {
  assert.equal(getModeForDarkness(0), "light");
  assert.equal(getModeForDarkness(54), "light");
  assert.equal(getModeForDarkness(55), "dark");
  assert.equal(getModeForDarkness(100), "dark");
});

test("theme token mapping exposes the semantic css variables required by the app", () => {
  const variables = getThemeCssVariables({ themeId: "material", mode: "dark", darkness: 80 });
  assert.equal(typeof variables["--color-bg"], "string");
  assert.equal(typeof variables["--color-accent"], "string");
  assert.equal(typeof variables["--font-body"], "string");
});
