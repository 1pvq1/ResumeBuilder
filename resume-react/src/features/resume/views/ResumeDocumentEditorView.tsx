import type { ReactNode } from "react";
import type { ResumeDocument, ResumeSectionAppearanceOverride, ResumeSectionId } from "../../../content/types";
import { useAppPreferences } from "../../../app/preferences/AppPreferencesProvider";
import ResumeEditorShell from "../components/editor/ResumeEditorShell";
import ResumeEditorSectionNav from "../components/editor/ResumeEditorSectionNav";
import ResumeEditorSettingsPanel from "../components/editor/ResumeEditorSettingsPanel";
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
}) {
  const { openSettingsPanel, resumeEditor, setResumeEditorPreference } = useAppPreferences();
  const workspace = useResumeEditorWorkspaceCoordinator(draft, surfaceMode);
  const isSplitSectionFocus = surfaceMode === "split" && editorMode === "data" && workspace.splitDisplayMode === "section-focus" && workspace.canUseSplitFocusMode;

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

  const dataContent = isSplitSectionFocus
    ? dataPanelsBySection[workspace.focusedSectionId]
    : (
      <>
        {dataPanelsBySection.overview}
        {dataPanelsBySection.about}
        {dataPanelsBySection.skills}
        {dataPanelsBySection.projects}
        {dataPanelsBySection.experience}
        {dataPanelsBySection.education}
        {dataPanelsBySection.certificates}
      </>
    );

  const lookContent = (
    <ResumeEditorSettingsPanel
      design={draft.design}
      onUpdateDesign={onUpdateDesign}
      onUpdateSectionAppearance={onUpdateSectionAppearance}
      onResetSectionAppearance={onResetSectionAppearance}
      onResetDesign={onResetDesign}
      onOpenAppSettings={() => openSettingsPanel("appearance")}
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
        splitDisplayMode={workspace.splitDisplayMode}
        focusedSectionId={workspace.focusedSectionId}
        focusedSectionLabel={workspace.focusedSectionId.charAt(0).toUpperCase() + workspace.focusedSectionId.slice(1)}
        saveState={saveState}
        setSurfaceMode={setSurfaceMode}
        setSplitDisplayMode={(mode: ResumeEditorSplitDisplayMode) => {
          workspace.setSplitDisplayMode(mode);

          if (mode === "section-focus") {
            setResumeEditorPreference("splitScrollMode", "synced");
          }
        }}
        splitPaneRatio={resumeEditor.splitPaneRatio}
        splitScrollMode={resumeEditor.splitScrollMode}
        setSplitPaneRatio={(splitPaneRatio) => setResumeEditorPreference("splitPaneRatio", splitPaneRatio)}
        resetSplitPaneRatio={() => setResumeEditorPreference("splitPaneRatio", 56)}
        setSplitScrollMode={(splitScrollMode) => setResumeEditorPreference("splitScrollMode", splitScrollMode)}
        onDuplicate={onDuplicate}
        onDelete={onDelete}
        formRail={
          <ResumeEditorSectionNav
            surfaceMode={surfaceMode}
            editorMode={editorMode}
            splitDisplayMode={workspace.splitDisplayMode}
            focusedSectionId={workspace.focusedSectionId}
            setEditorMode={setEditorMode}
            onDataSectionSelect={workspace.setFocusedSectionId}
            onOpenAppSettings={() => openSettingsPanel("appearance")}
          />
        }
        formContent={
          editorMode === "look" ? lookContent : dataContent
        }
        previewContent={
          <ResumeThemeScope design={previewResume.design}>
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
