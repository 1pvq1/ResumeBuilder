import type { AppMode } from "../../../../content/types";

export function canAccessBlogAuthoring(appMode: AppMode, isEditModeAvailable: boolean) {
  return isEditModeAvailable && appMode === "edit";
}
