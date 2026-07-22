import type { AppMode, ColorMode } from "../../../content/types";

export function clampDarkness(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function getModeForDarkness(darkness: number): ColorMode {
  return clampDarkness(darkness) >= 55 ? "dark" : "light";
}

export function getDarknessForModeSwitch(currentDarkness: number, mode: ColorMode) {
  const darkness = clampDarkness(currentDarkness);

  if (mode === "dark") {
    return darkness < 28 ? 72 : darkness;
  }

  return darkness > 72 ? 16 : darkness;
}

export function getThemeBrightness(mode: ColorMode, darkness: number) {
  const normalized = clampDarkness(darkness);

  return mode === "dark"
    ? `${Math.max(0.82, 1 - normalized * 0.0012)}`
    : `${Math.max(0.76, 1 - normalized * 0.0024)}`;
}

export function coerceAppMode(mode: AppMode, allowEditMode: boolean): AppMode {
  if (mode === "edit" && !allowEditMode) {
    return "view";
  }

  return mode;
}
