import type { ReactNode } from "react";
import ResumeHero from "../components/viewer/ResumeHero";
import ResumeSections from "../components/viewer/ResumeSections";
import ResumeViewerLayout from "../components/viewer/ResumeViewerLayout";
import type { RenderableResume } from "../mappers/resumeRender.mapper";

export default function ResumeViewerView({
  backHref,
  backLabel,
  resume,
  topbarActions,
  heroActions,
}: {
  backHref: string;
  backLabel: string;
  resume: RenderableResume;
  topbarActions?: ReactNode;
  heroActions?: ReactNode;
}) {
  return (
    <ResumeViewerLayout backHref={backHref} backLabel={backLabel} actions={topbarActions}>
      <main className="o-container pg-resume-viewer__content">
        <ResumeHero resume={resume} extraActions={heroActions} />
        <ResumeSections resume={resume} />
      </main>
    </ResumeViewerLayout>
  );
}
