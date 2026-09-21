import { Navigate, useNavigate, useParams } from "react-router-dom";
import ResumeDocumentEditorView from "../views/ResumeDocumentEditorView";
import { useResumeDocumentEditorViewModel } from "../viewmodels/useResumeDocumentEditorViewModel";
import "../styles/entries/editor.entry.css";
import ResumeLanguageSwitcher from "../components/translation/ResumeLanguageSwitcher";

export default function ResumeDocumentEditorRoute() {
  const { resumeId } = useParams();

  return <ResumeDocumentEditorSession key={resumeId ?? "missing"} resumeId={resumeId} />;
}

function ResumeDocumentEditorSession({ resumeId }: { resumeId?: string }) {
  const navigate = useNavigate();
  const model = useResumeDocumentEditorViewModel(resumeId, navigate);

  if (model.redirectTo) {
    return <Navigate to={model.redirectTo} replace state={model.redirectState ?? undefined} />;
  }

  if (!model.draft || !model.previewResume) {
    return (
      <div className="o-container pg-resume-index">
        <section className="c-card pg-resume-workspace__empty">
          <h2>Loading editor...</h2>
        </section>
      </div>
    );
  }

  return (
    <ResumeDocumentEditorView
      draft={model.draft}
      previewResume={model.previewResume}
      surfaceMode={model.surfaceMode}
      editorMode={model.editorMode}
      saveState={model.saveState}
      setSurfaceMode={model.setSurfaceMode}
      setEditorMode={model.setEditorMode}
      onUpdateDraft={model.updateDraft}
      onUpdateDesign={model.updateDesign}
      onUpdateSectionAppearance={model.updateSectionAppearance}
      onResetSectionAppearance={model.resetSectionAppearance}
      onResetDesign={model.resetDesign}
      onToggleSection={model.toggleSection}
      onDuplicate={model.handleDuplicate}
      onDelete={model.handleDelete}
      languageControls={<ResumeLanguageSwitcher source={{ kind: "document", document: model.draft }} surface="editor" beforeLeave={model.flushDraft} />}
    />
  );
}
