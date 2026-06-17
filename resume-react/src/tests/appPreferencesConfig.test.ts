import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  cyberpunkAccentOptions,
  cyberpunkButtonOptions,
  settingsSections,
  themeOptions,
} from "../app/preferences/config";

test("settings registry exposes the expected stable section ids", () => {
  assert.deepEqual(
    settingsSections.map((section) => section.id),
    ["mode", "appearance", "motion"],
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
