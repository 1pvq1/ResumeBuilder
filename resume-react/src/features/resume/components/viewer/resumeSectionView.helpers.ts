import { classNames } from "../../../../shared/lib/classNames";
import type { ResumeSectionId } from "../../../../content/types";
import { isSectionVisible, type RenderableResume } from "../../mappers/resumeRender.mapper";
import { scoreResumeCollectionContent } from "../../mappers/resumeCollectionLayout";

export function getPreviewTargetAttributes(
  targetId: string | undefined,
  highlightedPreviewTargetId?: string | null,
): Record<string, string | undefined> {
  if (!targetId) return {};

  return {
    "data-preview-target": targetId,
    "data-preview-highlighted": highlightedPreviewTargetId === targetId ? "true" : undefined,
  };
}

export function getResumeSectionClassName(printMode: boolean, ...classNamesList: string[]) {
  return classNames("c-card", "p-resume-section", ...classNamesList, printMode && "print-card");
}

export function shouldRenderResumeSection(
  resume: RenderableResume,
  sectionId: ResumeSectionId,
  focusedSectionId?: ResumeSectionId,
) {
  return isSectionVisible(resume.sectionVisibility, sectionId) && (!focusedSectionId || focusedSectionId === sectionId);
}

export function splitProjectTech(tech: string) {
  return tech.split(/\s*\+\s*|\s*,\s*/).map((item) => item.trim()).filter(Boolean);
}

export function getSkillGroupScore(group: RenderableResume["skills"][number]) {
  return scoreResumeCollectionContent({
    text: [group.group, ...group.items.flatMap((item) => [item.title, ...item.list, ...(item.description ?? [])])],
    listItemCount: group.items.reduce((count, item) => count + item.list.length + (item.description?.length ?? 0), 0),
  });
}

export function getProjectScore(project: RenderableResume["projects"][number]) {
  return scoreResumeCollectionContent({
    text: [project.title, project.time, project.tech, project.repoUrl, project.summary, ...project.contribution],
    listItemCount: project.contribution.length,
  });
}

export function getExperienceScore(experience: RenderableResume["experience"][number]) {
  return scoreResumeCollectionContent({
    text: [experience.company, experience.role, experience.time, experience.summary, ...experience.details],
    listItemCount: experience.details.length,
  });
}

export function getEducationScore(education: RenderableResume["education"][number]) {
  return scoreResumeCollectionContent({
    text: [education.school, education.major, education.degree, education.time, ...education.details],
    listItemCount: education.details.length,
  });
}

export function getCertificateScore(certificate: RenderableResume["certificates"][number]) {
  return scoreResumeCollectionContent({
    text: [certificate.name, certificate.org, certificate.time, certificate.id],
    hasImage: Boolean(certificate.img),
  });
}
