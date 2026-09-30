import { Navigate, useParams } from "react-router-dom";
import ResumePrintView from "../views/ResumePrintView";
import "../styles/entries/print.entry.css";
import ResumeLanguageSwitcher from "../components/translation/ResumeLanguageSwitcher";
import { useResumeModule } from "./resumeModule.context";
import { useResumePrintViewModel } from "../viewmodels/useResumePrintViewModel";
import ResumePdfDownloadButton from "../components/pdf/ResumePdfDownloadButton";

export default function ResumeDocumentPrintRoute() {
  const { resumeId } = useParams();
  const module = useResumeModule();
  const document = resumeId ? module.documents.get(resumeId) : null;
  const model = useResumePrintViewModel({ kind: "document", resumeId });

  if (model.redirectTo) {
    return <Navigate to={model.redirectTo} replace state={model.redirectState ?? undefined} />;
  }

  if (!model.backHref || !model.resume) {
    return <Navigate to="/resume" replace state={{ resumeNotice: "The requested resume draft could not be found." }} />;
  }

  return <ResumePrintView
    backHref={model.backHref}
    resume={model.resume}
    toolbarActions={document ? <ResumeLanguageSwitcher source={{ kind: "document", document }} surface="print" /> : null}
    downloadAction={document ? <ResumePdfDownloadButton document={document} /> : null}
  />;
}
