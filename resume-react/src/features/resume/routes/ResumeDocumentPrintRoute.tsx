import { Navigate, useParams } from "react-router-dom";
import ResumePrintView from "../views/ResumePrintView";
import "../styles/entries/print.entry.css";
import { useResumePrintViewModel } from "../viewmodels/useResumePrintViewModel";

export default function ResumeDocumentPrintRoute() {
  const { resumeId } = useParams();
  const model = useResumePrintViewModel({ kind: "document", resumeId });

  if (model.redirectTo) {
    return <Navigate to={model.redirectTo} replace state={model.redirectState ?? undefined} />;
  }

  if (!model.backHref || !model.resume) {
    return <Navigate to="/resume" replace state={{ resumeNotice: "The requested resume draft could not be found." }} />;
  }

  return <ResumePrintView backHref={model.backHref} resume={model.resume} />;
}
