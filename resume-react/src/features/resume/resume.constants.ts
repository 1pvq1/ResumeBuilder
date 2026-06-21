import { resumeSectionNav } from "./config";

export type SurfaceMode = "form" | "split" | "preview";
export type SaveState = "saved" | "saving" | "unsaved";

export const resumeSurfaceModes: SurfaceMode[] = ["form", "split", "preview"];
export const defaultResumeEditorSurfaceMode: SurfaceMode = "form";

export const resumeEditorSectionNav = [
  { id: "editor-overview", label: "Overview" },
  ...resumeSectionNav.map((section) => ({ id: `editor-${section.id}`, label: section.label })),
] as const;
