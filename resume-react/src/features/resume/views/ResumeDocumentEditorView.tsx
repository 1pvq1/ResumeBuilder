import type { ReactNode } from "react";
import type { ResumeDocument, ResumeSectionAppearanceOverride, ResumeSectionId } from "../../../content/types";
import { useAppPreferences } from "../../../app/preferences/AppPreferencesProvider";
import ResumeEditorShell from "../components/editor/ResumeEditorShell";
import ResumeEditorSectionNav from "../components/editor/ResumeEditorSectionNav";
import ResumeLookInspector from "../components/editor/look/ResumeLookInspector";
import ResumeDesignSummary from "../components/editor/look/ResumeDesignSummary";
import { ResumeEditorPreviewProvider } from "../components/editor/ResumeEditorPreviewContext";
import ResumeAboutSection from "../components/editor/sections/ResumeAboutSection";
import ResumeCertificatesSection from "../components/editor/sections/ResumeCertificatesSection";
import ResumeEducationSection from "../components/editor/sections/ResumeEducationSection";
import ResumeExperienceSection from "../components/editor/sections/ResumeExperienceSection";
import ResumeOverviewSection from "../components/editor/sections/ResumeOverviewSection";
import ResumeProjectsSection from "../components/editor/sections/ResumeProjectsSection";
import ResumeSkillsSection from "../components/editor/sections/ResumeSkillsSection";
import ResumeSections from "../components/viewer/ResumeSections";
import ResumeThemeScope from "../components/viewer/ResumeThemeScope";
import type { RenderableResume } from "../mappers/resumeRender.mapper";
import type { EditorMode, ResumeEditorSplitDisplayMode, SaveState, SurfaceMode } from "../resume.constants";
import type { DraftUpdater } from "../viewmodels/useResumeDocumentEditorViewModel";
import { useResumeEditorWorkspaceCoordinator } from "../viewmodels/useResumeEditorWorkspaceCoordinator";
import type { ResumeDesignSettings } from "../../../content/types";
import type { ResumeEditorRailGroupId } from "../../../app/preferences/types";
import ResumeMiniPreview from "../components/editor/look/ResumeMiniPreview";
import ResumePaperWorkspace from "../paper/ResumePaperWorkspace";
import ResumePaperZoom from "../paper/ResumePaperZoom";

export default function ResumeDocumentEditorView({
  draft,
  previewResume,
  surfaceMode,
  editorMode,
  saveState,
  setSurfaceMode,
  setEditorMode,
  onUpdateDraft,
  onUpdateDesign,
  onUpdateSectionAppearance,
  onResetSectionAppearance,
  onResetDesign,
  onToggleSection,
  onDuplicate,
  onDelete,
  onPrint,
  languageControls,
}: {
  draft: ResumeDocument;
  previewResume: RenderableResume;
  surfaceMode: SurfaceMode;
  editorMode: EditorMode;
  saveState: SaveState;
  setSurfaceMode: (mode: SurfaceMode) => void;
  setEditorMode: (mode: EditorMode) => void;
  onUpdateDraft: DraftUpdater;
  onUpdateDesign: <K extends keyof ResumeDesignSettings>(key: K, value: ResumeDesignSettings[K]) => void;
  onUpdateSectionAppearance: (sectionId: ResumeSectionId, patch: Partial<ResumeSectionAppearanceOverride>) => void;
  onResetSectionAppearance: (sectionId: ResumeSectionId) => void;
  onResetDesign: () => void;
  onToggleSection: (sectionId: keyof ResumeDocument["sectionVisibility"]) => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onPrint: () => void;
  languageControls?: ReactNode;
}) {
  const { openSettingsPanel, resumeEditor, setResumeEditorPreference } = useAppPreferences();
  const workspace = useResumeEditorWorkspaceCoordinator(draft, surfaceMode);
  const isA4 = resumeEditor.previewLayout === "a4";
  const effectiveSplitDisplayMode = isA4 ? "full" : workspace.splitDisplayMode;
  const isSplitSectionFocus = surfaceMode === "split" && editorMode === "data" && effectiveSplitDisplayMode === "section-focus" && workspace.canUseSplitFocusMode;
  const showLookDock = editorMode === "look" && surfaceMode === "form" && workspace.canShowLookSummaryDock;

  function setRailGroupExpanded(groupId: ResumeEditorRailGroupId, expanded: boolean) {
    const current = resumeEditor.expandedRailGroupIds;
    const next = expanded
      ? [...new Set([...current, groupId])]
      : current.filter((id) => id !== groupId);
    setResumeEditorPreference("expandedRailGroupIds", next);
  }

  function toggleRailGroup(groupId: ResumeEditorRailGroupId) {
    setRailGroupExpanded(groupId, !resumeEditor.expandedRailGroupIds.includes(groupId));
  }

  const dataPanelsBySection: Record<"overview" | "about" | "skills" | "projects" | "experience" | "education" | "certificates", ReactNode> = {
    overview: <ResumeOverviewSection draft={draft} onUpdateDraft={onUpdateDraft} />,
    about: <ResumeAboutSection draft={draft} onUpdateDraft={onUpdateDraft} onToggle={() => onToggleSection("about")} />,
    skills: (
      <ResumeSkillsSection
        draft={draft}
        onUpdateDraft={onUpdateDraft}
        onToggle={() => onToggleSection("skills")}
        activeGroupIndex={workspace.activeSkillGroupIndex}
        onSelectGroupIndex={workspace.setActiveSkillGroupIndex}
        activeItemIndex={workspace.activeSkillItemIndex}
        onSelectItemIndex={workspace.setActiveSkillItemIndex}
      />
    ),
    projects: (
      <ResumeProjectsSection
        draft={draft}
        onUpdateDraft={onUpdateDraft}
        onToggle={() => onToggleSection("projects")}
        activeIndex={workspace.collectionIndices.projects}
        onSelectIndex={(index) => workspace.setCollectionIndex("projects", index)}
      />
    ),
    experience: (
      <ResumeExperienceSection
        draft={draft}
        onUpdateDraft={onUpdateDraft}
        onToggle={() => onToggleSection("experience")}
        activeIndex={workspace.collectionIndices.experience}
        onSelectIndex={(index) => workspace.setCollectionIndex("experience", index)}
      />
    ),
    education: (
      <ResumeEducationSection
        draft={draft}
        onUpdateDraft={onUpdateDraft}
        onToggle={() => onToggleSection("education")}
        activeIndex={workspace.collectionIndices.education}
        onSelectIndex={(index) => workspace.setCollectionIndex("education", index)}
      />
    ),
    certificates: (
      <ResumeCertificatesSection
        draft={draft}
        onUpdateDraft={onUpdateDraft}
        onToggle={() => onToggleSection("certificates")}
        activeIndex={workspace.collectionIndices.certificates}
        onSelectIndex={(index) => workspace.setCollectionIndex("certificates", index)}
      />
    ),
  };

  const dataContent = (
    <div id="resume-editor-data-surface" className="pg-resume-editor__data-surface">
      {isSplitSectionFocus ? dataPanelsBySection[workspace.focusedSectionId] : (
        <>
        {dataPanelsBySection.overview}
        {dataPanelsBySection.about}
        {dataPanelsBySection.skills}
        {dataPanelsBySection.projects}
        {dataPanelsBySection.experience}
        {dataPanelsBySection.education}
        {dataPanelsBySection.certificates}
        </>
      )}
    </div>
  );

  const lookContent = (
    <ResumeLookInspector
      design={draft.design}
      saveState={saveState}
      activeTab={workspace.lookTab}
      activeOverrideSectionId={workspace.activeLookOverrideSectionId}
      onActiveTabChange={workspace.setLookTab}
      onActiveNavigationChange={workspace.setActiveLookNavigationId}
      onActiveOverrideSectionChange={workspace.setActiveLookOverrideSectionId}
      onUpdateDesign={onUpdateDesign}
      onUpdateSectionAppearance={onUpdateSectionAppearance}
      onResetSectionAppearance={onResetSectionAppearance}
      onResetDesign={onResetDesign}
    />
  );

  return (
    <ResumeEditorPreviewProvider
      value={{
        activePreviewTargetId: workspace.activePreviewTargetId,
        activatePreviewTarget: workspace.activatePreviewTarget,
        clearPreviewTarget: workspace.clearPreviewTarget,
      }}
    >
      <ResumeEditorShell
        resumeId={draft.id}
        title={draft.title}
        targetRole={draft.targetRole}
        surfaceMode={surfaceMode}
        layoutMode={workspace.layoutMode}
        splitDesktopVisible={workspace.splitDesktopVisible}
        splitDisplayMode={effectiveSplitDisplayMode}
        focusedSectionId={workspace.focusedSectionId}
        focusedSectionLabel={workspace.focusedSectionId.charAt(0).toUpperCase() + workspace.focusedSectionId.slice(1)}
        saveState={saveState}
        setSurfaceMode={setSurfaceMode}
        setSplitDisplayMode={(mode: ResumeEditorSplitDisplayMode) => {
          if (mode === "section-focus") setResumeEditorPreference("previewLayout", "default");
          workspace.setSplitDisplayMode(mode);
        }}
        onOpenA4Preview={() => { setResumeEditorPreference("previewLayout", "a4"); setSurfaceMode("preview"); }}
        previewToolbar={<div className="resume-editor-paper-controls" role="group" aria-label="Preview layout">
          <span>Preview layout</span>
          {(["default", "a4"] as const).map((layout) => <button key={layout} type="button" className={`c-button c-button--${resumeEditor.previewLayout === layout ? "primary" : "secondary"}`} aria-pressed={resumeEditor.previewLayout === layout} onClick={() => setResumeEditorPreference("previewLayout", layout)}>{layout === "a4" ? "A4" : "Default"}</button>)}
          {isA4 ? <ResumePaperZoom value={resumeEditor.previewZoom} onChange={(zoom) => setResumeEditorPreference("previewZoom", zoom)} /> : null}
        </div>}
        splitPaneRatio={resumeEditor.splitPaneRatio}
        entryLayout={resumeEditor.entryLayout}
        setSplitPaneRatio={(splitPaneRatio) => setResumeEditorPreference("splitPaneRatio", splitPaneRatio)}
        resetSplitPaneRatio={() => setResumeEditorPreference("splitPaneRatio", 56)}
        setEntryLayout={(entryLayout) => setResumeEditorPreference("entryLayout", entryLayout)}
        onDuplicate={onDuplicate}
        onDelete={onDelete}
        onPrint={onPrint}
        languageControls={languageControls}
        formRail={
          <ResumeEditorSectionNav
            surfaceMode={surfaceMode}
            editorMode={editorMode}
            splitDisplayMode={effectiveSplitDisplayMode}
            focusedSectionId={workspace.focusedSectionId}
            setEditorMode={setEditorMode}
            onDataSectionSelect={(sectionId) => {
              setRailGroupExpanded("data-sections", true);
              workspace.setFocusedSectionId(sectionId);
            }}
            activeLookNavigationId={workspace.activeLookNavigationId}
            onLookNavigationSelect={(navigationId) => {
              setRailGroupExpanded(navigationId === "editor-look-section-overrides" ? "look-overrides" : "look-appearance", true);
              workspace.selectLookNavigation(navigationId);
              window.requestAnimationFrame(() => {
                const target = document.getElementById(navigationId);
                const viewport = document.getElementById("resume-editor-form-viewport");

                if (target && viewport?.classList.contains("pg-resume-editor__form-viewport--split")) {
                  viewport.scrollTo({ top: target.offsetTop - 16, behavior: "smooth" });
                  return;
                }

                target?.scrollIntoView({ behavior: "smooth", block: "start" });
              });
            }}
            onOpenAppSettings={() => openSettingsPanel("appearance")}
            expandedGroupIds={resumeEditor.expandedRailGroupIds}
            onToggleGroup={toggleRailGroup}
          />
        }
        formContent={
          editorMode === "look" ? lookContent : dataContent
        }
        lookSummary={showLookDock ? (
          <ResumeDesignSummary
            aside
            design={draft.design}
            saveState={saveState}
            overrideCount={Object.keys(draft.design.sectionAppearanceOverrides).length}
            reference={<ResumeMiniPreview resume={previewResume} />}
            onOpenPreview={() => setSurfaceMode("preview")}
          />
        ) : null}
        previewContent={
          isA4 ? <ResumePaperWorkspace resume={previewResume} zoom={resumeEditor.previewZoom} onZoomChange={(zoom) => setResumeEditorPreference("previewZoom", zoom)} highlightedTarget={workspace.activePreviewTargetId} /> : <ResumeThemeScope design={previewResume.design}>
            <ResumeSections
              resume={previewResume}
              focusedSectionId={isSplitSectionFocus ? workspace.focusedSectionId : undefined}
              highlightedPreviewTargetId={workspace.activePreviewTargetId}
            />
          </ResumeThemeScope>
        }
      />
    </ResumeEditorPreviewProvider>
  );
}
