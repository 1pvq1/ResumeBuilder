import ResumeSections from "../../viewer/ResumeSections";
import ResumeThemeScope from "../../viewer/ResumeThemeScope";
import type { RenderableResume } from "../../../mappers/resumeRender.mapper";

export default function ResumeMiniPreview({ resume }: { resume: RenderableResume }) {
  return (
    <div className="pg-resume-mini-preview" aria-label="Live resume reference">
      <div className="pg-resume-mini-preview__viewport">
        <div className="pg-resume-mini-preview__canvas">
          <ResumeThemeScope design={resume.design}>
            <ResumeSections resume={resume} />
          </ResumeThemeScope>
        </div>
      </div>
    </div>
  );
}
