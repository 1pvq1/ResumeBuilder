import { resumeSectionNav } from "../config";
import { isSectionVisible, type RenderableResume } from "./resumeRender.mapper";

export function getVisibleResumePrintSections(resume: RenderableResume) {
  return resumeSectionNav.filter((section) => isSectionVisible(resume.sectionVisibility, section.id));
}
