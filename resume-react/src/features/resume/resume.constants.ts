import { resumeSectionNav } from "./config";
import type { ResumeSemanticIconId } from "./components/viewer/ResumeIcon";
import type { ResumeEditorRailGroupId } from "../../app/preferences/types";

export type SurfaceMode = "form" | "split" | "preview";
export type EditorMode = "data" | "look";
export type SaveState = "saved" | "saving" | "unsaved";
export type ResumeEditorSplitDisplayMode = "full" | "section-focus";
export type ResumeLookInspectorTab = "global" | "section-overrides";
export type ResumeLookNavigationId = "editor-look-layout" | "editor-look-content-layouts" | "editor-look-components" | "editor-look-tags" | "editor-look-icons" | "editor-look-section-overrides";

export const resumeSurfaceModes: SurfaceMode[] = ["form", "split", "preview"];
export const defaultResumeEditorSurfaceMode: SurfaceMode = "form";
export const defaultResumeEditorMode: EditorMode = "data";
export const defaultResumeEditorSplitDisplayMode: ResumeEditorSplitDisplayMode = "full";

export const resumeEditorSectionNav = [
  { id: "editor-overview", label: "Overview" },
  ...resumeSectionNav.map((section) => ({ id: `editor-${section.id}`, label: section.label })),
] as const;

export const resumeEditorSplitDisplayModes: Array<{ id: ResumeEditorSplitDisplayMode; label: string }> = [
  { id: "full", label: "Full" },
  { id: "section-focus", label: "Section Focus" },
];

export const resumeEditorLookNav: Array<{ id: ResumeLookNavigationId; label: string; tab: ResumeLookInspectorTab }> = [
  { id: "editor-look-layout", label: "Layout", tab: "global" },
  { id: "editor-look-content-layouts", label: "Content Layouts", tab: "global" },
  { id: "editor-look-components", label: "Components", tab: "global" },
  { id: "editor-look-tags", label: "Tags", tab: "global" },
  { id: "editor-look-icons", label: "Icons", tab: "global" },
  { id: "editor-look-section-overrides", label: "Section Overrides", tab: "section-overrides" },
];

export const resumeEditorDataNavigationIcons: Record<typeof resumeEditorSectionNav[number]["id"], ResumeSemanticIconId> = {
  "editor-overview": "tooling",
  "editor-about": "aboutProfile",
  "editor-skills": "skills",
  "editor-projects": "projects",
  "editor-experience": "experience",
  "editor-education": "education",
  "editor-certificates": "certificates",
};

export const resumeEditorLookNavigationIcons: Record<ResumeLookNavigationId, ResumeSemanticIconId> = {
  "editor-look-layout": "platform",
  "editor-look-content-layouts": "projects",
  "editor-look-components": "tooling",
  "editor-look-tags": "skillTags",
  "editor-look-icons": "genericTag",
  "editor-look-section-overrides": "tooling",
};

export interface ResumeEditorRailGroup {
  id: ResumeEditorRailGroupId;
  label: string;
  mode: EditorMode;
  itemIds: readonly string[];
  placeholder?: string;
}

export const resumeEditorRailGroups: readonly ResumeEditorRailGroup[] = [
  {
    id: "data-sections",
    label: "Edit Sections",
    mode: "data",
    itemIds: resumeEditorSectionNav.map((item) => item.id),
  },
  {
    id: "data-tools",
    label: "Future Tools",
    mode: "data",
    itemIds: [],
    placeholder: "More editing tools will appear here.",
  },
  {
    id: "look-appearance",
    label: "Appearance",
    mode: "look",
    itemIds: resumeEditorLookNav.filter((item) => item.tab === "global").map((item) => item.id),
  },
  {
    id: "look-overrides",
    label: "Section Overrides",
    mode: "look",
    itemIds: ["editor-look-section-overrides"],
  },
];
