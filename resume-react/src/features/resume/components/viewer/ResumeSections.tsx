import { usePreferenceSelector } from "@platform/preferences/AppPreferencesProvider";
import { resolveTimelineAppearance } from "@app/preferences/timelineAppearance";
import type { ResumeSectionId } from "@domain/resume/model";
import type { RenderableResume } from "../../mappers/resumeRender.mapper";
import { ResumeAboutView } from "./sections/ResumeAboutView";
import { ResumeCertificatesView } from "./sections/ResumeCertificatesView";
import { ResumeEducationView } from "./sections/ResumeEducationView";
import { ResumeExperienceView } from "./sections/ResumeExperienceView";
import { ResumeProjectsView } from "./sections/ResumeProjectsView";
import { ResumeSkillsView } from "./sections/ResumeSkillsView";
import { shouldRenderResumeSection } from "./resumeSectionView.helpers";

export interface ResumeSectionsProps {
  resume: RenderableResume;
  printMode?: boolean;
  focusedSectionId?: ResumeSectionId;
  highlightedPreviewTargetId?: string | null;
}

export default function ResumeSections(props: ResumeSectionsProps) {
  return <ResumeSectionsContent {...props} />;
}

export function ResumeSectionsContent({
  resume,
  printMode = false,
  focusedSectionId,
  highlightedPreviewTargetId,
}: ResumeSectionsProps) {
  const cyberpunk = usePreferenceSelector((preferences) => preferences.cyberpunk);
  const timelineAppearance = resolveTimelineAppearance(cyberpunk, "resume");
  const sectionProps = { resume, printMode, highlightedPreviewTargetId };

  return (
    <>
      {shouldRenderResumeSection(resume, "about", focusedSectionId) ? (
        <ResumeAboutView {...sectionProps} />
      ) : null}
      {shouldRenderResumeSection(resume, "skills", focusedSectionId) ? (
        <ResumeSkillsView {...sectionProps} />
      ) : null}
      {shouldRenderResumeSection(resume, "projects", focusedSectionId) ? (
        <ResumeProjectsView {...sectionProps} />
      ) : null}
      {shouldRenderResumeSection(resume, "experience", focusedSectionId) ? (
        <ResumeExperienceView {...sectionProps} timelineAppearance={timelineAppearance} />
      ) : null}
      {shouldRenderResumeSection(resume, "education", focusedSectionId) ? (
        <ResumeEducationView {...sectionProps} />
      ) : null}
      {shouldRenderResumeSection(resume, "certificates", focusedSectionId) ? (
        <ResumeCertificatesView {...sectionProps} />
      ) : null}
    </>
  );
}
