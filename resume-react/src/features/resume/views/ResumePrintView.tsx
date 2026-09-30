import { useEffect, type ReactNode } from "react";
import { useAppPreferences } from "../../../app/preferences/AppPreferencesProvider";
import ResumePaperWorkspace from "../paper/ResumePaperWorkspace";
import type { RenderableResume } from "../mappers/resumeRender.mapper";

export default function ResumePrintView({
  backHref,
  resume,
  toolbarActions,
  downloadAction,
}: {
  backHref: string;
  resume: RenderableResume;
  toolbarActions?: ReactNode;
  downloadAction?: ReactNode;
}) {
  const { resumeEditor, setResumeEditorPreference } = useAppPreferences();
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${resume.printTitle} - Resume`;

    return () => {
      document.title = previousTitle;
    };
  }, [resume.printTitle]);

  return (
    <main className="pg-resume-print-shell" aria-label={`${resume.printTitle} print preview`}>
      <ResumePaperWorkspace resume={resume} backHref={backHref} zoom={resumeEditor.previewZoom} onZoomChange={(zoom) => setResumeEditorPreference("previewZoom", zoom)} toolbarActions={toolbarActions} downloadAction={downloadAction} />
    </main>
  );
}
