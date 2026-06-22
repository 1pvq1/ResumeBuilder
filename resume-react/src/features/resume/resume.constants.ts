import { resumeSectionNav } from "./config";
import { resumeDesignSections } from "./resumeDesign";

export type SurfaceMode = "form" | "split" | "preview";
export type EditorMode = "data" | "look";
export type SaveState = "saved" | "saving" | "unsaved";

export const resumeSurfaceModes: SurfaceMode[] = ["form", "split", "preview"];
export const defaultResumeEditorSurfaceMode: SurfaceMode = "form";
export const defaultResumeEditorMode: EditorMode = "data";

export const resumeEditorSectionNav = [
  { id: "editor-overview", label: "Overview" },
  ...resumeSectionNav.map((section) => ({ id: `editor-${section.id}`, label: section.label })),
] as const;

export const resumeEditorLookNav = resumeDesignSections.map((section) => ({
  id: `editor-look-${section.id}`,
  label: section.label,
})) as Array<{ id: string; label: string }>;
