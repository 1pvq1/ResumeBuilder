import type { RenderableResume } from "../../mappers/resumeRender.mapper";

export interface ResumeSectionViewProps {
  resume: RenderableResume;
  printMode: boolean;
  highlightedPreviewTargetId?: string | null;
}
