import type { ResumeDesignSettings } from "../../../../../content/types";

export function countResumeAppearanceOverrides(design: ResumeDesignSettings) {
  return Object.keys(design.sectionAppearanceOverrides).length;
}
