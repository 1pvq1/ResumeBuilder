import { useLocation } from "react-router-dom";
import type { ResumeEditorRailGroupId } from "../../../../app/preferences/types";
import { classNames } from "../../../../shared/lib/classNames";
import CyberpunkGlyph from "../../../../shared/ui/CyberpunkGlyph";
import { resumeSectionNav } from "../../config";
import ResumeIcon, { type ResumeSemanticIconId } from "../viewer/ResumeIcon";
import {
  resumeEditorDataNavigationIcons,
  resumeEditorLookNav,
  resumeEditorLookNavigationIcons,
  resumeEditorRailGroups,
  resumeEditorSectionNav,
} from "../../resume.constants";
import type { EditorMode, ResumeEditorSplitDisplayMode, ResumeLookNavigationId, SurfaceMode } from "../../resume.constants";
import type { ResumeSectionId } from "../../../../content/types";

export default function ResumeEditorSectionNav({
  surfaceMode,
  editorMode,
  splitDisplayMode,
  focusedSectionId,
  setEditorMode,
  onDataSectionSelect,
  activeLookNavigationId,
  onLookNavigationSelect,
  onOpenAppSettings,
  expandedGroupIds,
  onToggleGroup,
}: {
  surfaceMode?: SurfaceMode;
  editorMode: EditorMode;
  splitDisplayMode: ResumeEditorSplitDisplayMode;
  focusedSectionId: ResumeSectionId;
  setEditorMode: (mode: EditorMode) => void;
  onDataSectionSelect: (sectionId: ResumeSectionId) => void;
  activeLookNavigationId: ResumeLookNavigationId;
  onLookNavigationSelect: (navigationId: ResumeLookNavigationId) => void;
  onOpenAppSettings: () => void;
  expandedGroupIds: ResumeEditorRailGroupId[];
  onToggleGroup: (groupId: ResumeEditorRailGroupId) => void;
}) {
  const location = useLocation();
  const isSplit = surfaceMode === "split";
  const isSectionFocus = isSplit && editorMode === "data" && splitDisplayMode === "section-focus";
  const fallbackId = editorMode === "look" ? "editor-look-layout" : "editor-overview";
  const activeId = editorMode === "look"
    ? activeLookNavigationId
    : isSectionFocus
      ? `editor-${focusedSectionId}`
      : resumeEditorSectionNav.some((item) => item.id === location.hash.replace("#", ""))
        ? location.hash.replace("#", "")
        : fallbackId;
  const railGroups = resumeEditorRailGroups.filter((group) => group.mode === editorMode);

  function labelFor(id: string) {
    if (id.startsWith("editor-look-")) {
      return resumeEditorLookNav.find((item) => item.id === id)?.label ?? id;
    }

    return resumeEditorSectionNav.find((item) => item.id === id)?.label ?? id;
  }

  function iconFor(id: string): ResumeSemanticIconId {
    if (id.startsWith("editor-look-")) {
      return resumeEditorLookNavigationIcons[id as ResumeLookNavigationId];
    }

    return resumeEditorDataNavigationIcons[id as keyof typeof resumeEditorDataNavigationIcons] ?? "tooling";
  }

  return (
    <aside className={classNames("c-card", "pg-resume-editor__rail", isSplit ? "pg-resume-editor__rail--split" : undefined)}>
      <div className="o-stack">
        <header className="pg-resume-editor__rail-header">
          <span className="pg-resume-index__eyebrow pg-resume-editor__rail-title">Edit</span>
        </header>
        <div className="pg-resume-editor__rail-controls">
          <div className="pg-resume-editor__mode-switch" role="tablist" aria-label="Resume editor mode">
            {(["data", "look"] as const).map((mode) => (
              <button
                key={mode}
                id={`resume-editor-mode-${mode}`}
                type="button"
                role="tab"
                aria-selected={editorMode === mode}
                aria-controls={mode === "look" ? "resume-editor-look-surface" : "resume-editor-data-surface"}
                className={classNames("c-button", editorMode === mode ? "c-button--primary" : "c-button--secondary", "pg-resume-editor__mode-button")}
                onClick={() => setEditorMode(mode)}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                  event.preventDefault();
                  const nextMode = mode === "data" ? "look" : "data";
                  setEditorMode(nextMode);
                  window.requestAnimationFrame(() => document.getElementById(`resume-editor-mode-${nextMode}`)?.focus());
                }}
              >
                {mode === "data" ? "Data" : "Look"}
              </button>
            ))}
          </div>
          <button type="button" className="c-button c-button--secondary pg-resume-editor__rail-settings-button" onClick={onOpenAppSettings}>
            <CyberpunkGlyph name="settings" /> Settings
          </button>
        </div>
        <nav className={classNames("pg-resume-editor__rail-groups", isSplit ? "pg-resume-editor__rail-groups--split" : undefined)} aria-label={editorMode === "look" ? "Resume appearance controls" : "Resume editor sections"}>
          {railGroups.map((group) => {
            const expanded = expandedGroupIds.includes(group.id);
            const regionId = `resume-editor-rail-group-${group.id}`;
            const items = isSectionFocus && group.id === "data-sections"
              ? resumeSectionNav.map((section) => `editor-${section.id}`)
              : group.itemIds;

            return (
              <section key={group.id} className="pg-resume-editor__rail-group">
                <button type="button" className="pg-resume-editor__rail-group-toggle" aria-expanded={expanded} aria-controls={regionId} onClick={() => onToggleGroup(group.id)}>
                  <span>{group.label}</span>
                  <CyberpunkGlyph name={expanded ? "chevronLeft" : "chevronRight"} />
                </button>
                {expanded ? (
                  <div id={regionId} className="pg-resume-editor__section-nav">
                    {items.length ? items.map((id) => editorMode === "look" ? (
                      <button
                        key={id}
                        type="button"
                        className={classNames("pg-resume-editor__section-link", isSplit ? "pg-resume-editor__section-link--split" : undefined, activeId === id ? "pg-resume-editor__section-link--active" : undefined)}
                        aria-current={activeId === id ? "location" : undefined}
                        onClick={() => onLookNavigationSelect(id as ResumeLookNavigationId)}
                      >
                        <ResumeIcon iconId={iconFor(id)} provider="local" className="pg-resume-editor__section-icon" />
                        <span>{labelFor(id)}</span>
                      </button>
                    ) : (
                      <a
                        key={id}
                        href={`#${id}`}
                        className={classNames("pg-resume-editor__section-link", isSplit ? "pg-resume-editor__section-link--split" : undefined, activeId === id ? "pg-resume-editor__section-link--active" : undefined)}
                        aria-current={activeId === id ? "location" : undefined}
                        onClick={() => id !== "editor-overview" && onDataSectionSelect(id.replace("editor-", "") as ResumeSectionId)}
                      >
                        <ResumeIcon iconId={iconFor(id)} provider="local" className="pg-resume-editor__section-icon" />
                        <span>{labelFor(id)}</span>
                      </a>
                    )) : <p className="pg-resume-editor__rail-future"><CyberpunkGlyph name="plus" /> {group.placeholder}</p>}
                  </div>
                ) : null}
              </section>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
