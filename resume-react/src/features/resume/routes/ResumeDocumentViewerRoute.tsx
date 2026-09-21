import { Link, Navigate, useParams } from "react-router-dom";
import ResumeViewerView from "../views/ResumeViewerView";
import "../styles/entries/viewer.entry.css";
import { useResumeDocumentViewerViewModel } from "../viewmodels/useResumeDocumentViewerViewModel";
import ResumeLanguageSwitcher from "../components/translation/ResumeLanguageSwitcher";

export default function ResumeDocumentViewerRoute() {
  const { resumeId } = useParams();
  const model = useResumeDocumentViewerViewModel(resumeId);

  if (model.redirectTo) {
    return <Navigate to={model.redirectTo} replace state={model.redirectState ?? undefined} />;
  }

  const { document, resume } = model;

  if (!document || !resume) {
    return <Navigate to="/resume" replace state={{ resumeNotice: "The requested resume draft could not be found." }} />;
  }

  return (
    <ResumeViewerView
      backHref="/resume"
      backLabel="Resume workspace"
      resume={resume}
      topbarActions={
        <>
          <ResumeLanguageSwitcher source={{ kind: "document", document }} surface="viewer" />
          <Link to={`/resume/my/${document.id}/edit`} className="c-button c-button--primary">
            Edit Resume
          </Link>
          <Link to={`/resume/my/${document.id}/print`} className="c-button c-button--secondary">
            Print Version
          </Link>
        </>
      }
    />
  );
}
