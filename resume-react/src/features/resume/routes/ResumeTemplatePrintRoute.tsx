import { Navigate, useParams } from "react-router-dom";
import ResumePrintView from "../views/ResumePrintView";
import "../styles/entries/print.entry.css";
import { normalizeResumeProfileId } from "../../../content/resumes";
import ResumeLanguageSwitcher from "../components/translation/ResumeLanguageSwitcher";
import { useResumePrintViewModel } from "../viewmodels/useResumePrintViewModel";

export default function ResumeTemplatePrintRoute() {
  const { profileId } = useParams();
  const templateId = normalizeResumeProfileId(profileId);
  const model = useResumePrintViewModel({ kind: "template", profileId });

  if (model.redirectTo) {
    return <Navigate to={model.redirectTo} replace />;
  }

  if (!model.backHref || !model.resume) {
    return <Navigate to="/resume/general/print" replace />;
  }

  return <ResumePrintView backHref={model.backHref} resume={model.resume} toolbarActions={templateId ? <ResumeLanguageSwitcher source={{ kind: "template", templateId }} surface="print" /> : null} />;
}
