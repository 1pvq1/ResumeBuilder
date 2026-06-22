import type { ReactNode } from "react";
import ResumeSections from "../components/viewer/ResumeSections";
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
        <ResumeSections resume={resume} />
      </main>
    </ResumeViewerLayout>
  );
}
