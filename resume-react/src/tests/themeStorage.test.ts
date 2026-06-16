import { test } from "node:test";
import { strict as assert } from "node:assert";
import { getThemeCssVariables } from "../shared/theme/tokens";
import {
  DEFAULT_THEME_PREFERENCE,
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
  writeThemePreference({ themeId: "cyberpunk", mode: "light" }, storage);
  assert.deepEqual(readThemePreference(storage), { themeId: "cyberpunk", mode: "light" });
});

test("theme token mapping exposes the semantic css variables required by the app", () => {
  const variables = getThemeCssVariables({ themeId: "material", mode: "dark" });
  assert.equal(typeof variables["--color-bg"], "string");
  assert.equal(typeof variables["--color-accent"], "string");
  assert.equal(typeof variables["--font-body"], "string");
});
