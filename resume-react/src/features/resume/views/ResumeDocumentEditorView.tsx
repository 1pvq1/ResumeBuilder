import type { ResumeDocument } from "../../../content/types";
import ResumeEditorShell from "../components/editor/ResumeEditorShell";
import ResumeEditorSectionNav from "../components/editor/ResumeEditorSectionNav";
import ResumeAboutSection from "../components/editor/sections/ResumeAboutSection";
import ResumeCertificatesSection from "../components/editor/sections/ResumeCertificatesSection";
import ResumeEducationSection from "../components/editor/sections/ResumeEducationSection";
import ResumeExperienceSection from "../components/editor/sections/ResumeExperienceSection";
import ResumeOverviewSection from "../components/editor/sections/ResumeOverviewSection";
import ResumeProjectsSection from "../components/editor/sections/ResumeProjectsSection";
import ResumeSkillsSection from "../components/editor/sections/ResumeSkillsSection";
import ResumeHero from "../components/viewer/ResumeHero";
import ResumeSections from "../components/viewer/ResumeSections";
import type { RenderableResume } from "../mappers/resumeRender.mapper";
import type { SaveState, SurfaceMode } from "../resume.constants";
import type { DraftUpdater } from "../viewmodels/useResumeDocumentEditorViewModel";

export default function ResumeDocumentEditorView({
  draft,
  previewResume,
  surfaceMode,
  saveState,
  setSurfaceMode,
  onUpdateDraft,
  onToggleSection,
  onDuplicate,
  onDelete,
}: {
  draft: ResumeDocument;
  previewResume: RenderableResume;
  surfaceMode: SurfaceMode;
  saveState: SaveState;
  setSurfaceMode: (mode: SurfaceMode) => void;
  onUpdateDraft: DraftUpdater;
  onToggleSection: (sectionId: keyof ResumeDocument["sectionVisibility"]) => void;
  onDuplicate: () => void;
  onDelete: () => void;
}) {
  return (
    <ResumeEditorShell
      resumeId={draft.id}
      title={draft.title}
      targetRole={draft.targetRole}
      surfaceMode={surfaceMode}
      saveState={saveState}
      setSurfaceMode={setSurfaceMode}
      onDuplicate={onDuplicate}
      onDelete={onDelete}
      formRail={<ResumeEditorSectionNav surfaceMode={surfaceMode} />}
      formContent={
        <>
          <ResumeOverviewSection draft={draft} onUpdateDraft={onUpdateDraft} />
          <ResumeAboutSection draft={draft} onUpdateDraft={onUpdateDraft} onToggle={() => onToggleSection("about")} />
          <ResumeSkillsSection draft={draft} onUpdateDraft={onUpdateDraft} onToggle={() => onToggleSection("skills")} />
          <ResumeProjectsSection draft={draft} onUpdateDraft={onUpdateDraft} onToggle={() => onToggleSection("projects")} />
          <ResumeExperienceSection draft={draft} onUpdateDraft={onUpdateDraft} onToggle={() => onToggleSection("experience")} />
          <ResumeEducationSection draft={draft} onUpdateDraft={onUpdateDraft} onToggle={() => onToggleSection("education")} />
          <ResumeCertificatesSection draft={draft} onUpdateDraft={onUpdateDraft} onToggle={() => onToggleSection("certificates")} />
        </>
      }
      previewContent={
        <>
          <ResumeHero resume={previewResume} />
          <ResumeSections resume={previewResume} />
        </>
      }
    />
  );
}
