import { Link, Navigate, useParams } from "react-router-dom";
import ResumeViewerView from "../views/ResumeViewerView";
import "../styles/entries/viewer.entry.css";
import { useResumeTemplateViewerViewModel } from "../viewmodels/useResumeTemplateViewerViewModel";
import ResumeLanguageSwitcher from "../components/translation/ResumeLanguageSwitcher";

export default function ResumeTemplateViewerRoute() {
  const { profileId } = useParams();
  const model = useResumeTemplateViewerViewModel(profileId);

  if (model.redirectTo) {
    return <Navigate to={model.redirectTo} replace />;
  }

  const { profile, resume } = model;

  if (!profile || !resume) {
    return <Navigate to="/resume" replace />;
  }

  return (
    <ResumeViewerView
      backHref="/resume"
      backLabel="Resume workspace"
      resume={resume}
      topbarActions={
        <>
          <ResumeLanguageSwitcher source={{ kind: "template", templateId: profile.id }} surface="viewer" />
          <Link to={`/resume/new?template=${profile.id}`} className="c-button c-button--primary">
            Use This Template
          </Link>
          <Link to={`/resume/${profile.id}/print`} className="c-button c-button--secondary u-hide-print">
            Print Version
          </Link>
        </>
      }
    />
  );
}
