import type { ReactNode } from "react";
import ResumeSections from "../components/viewer/ResumeSections";
import ResumeThemeScope from "../components/viewer/ResumeThemeScope";
import ResumeViewerLayout from "../components/viewer/ResumeViewerLayout";
import type { RenderableResume } from "../mappers/resumeRender.mapper";

export default function ResumeViewerView({
  backHref,
  backLabel,
  resume,
  topbarActions,
}: {
  backHref: string;
  backLabel: string;
  resume: RenderableResume;
  topbarActions?: ReactNode;
}) {
  return (
    <ResumeViewerLayout backHref={backHref} backLabel={backLabel} actions={topbarActions}>
      <main className="o-container pg-resume-viewer__content">
        <ResumeThemeScope design={resume.design}>
          <ResumeSections resume={resume} />
        </ResumeThemeScope>
      </main>
    </ResumeViewerLayout>
  );
}
