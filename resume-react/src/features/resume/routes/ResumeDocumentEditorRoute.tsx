import { Navigate, useNavigate, useParams } from "react-router-dom";
import ResumeDocumentEditorView from "../views/ResumeDocumentEditorView";
import { useResumeDocumentEditorViewModel } from "../viewmodels/useResumeDocumentEditorViewModel";
import "../styles/entries/editor.entry.css";
import "../styles/shared-edit.pattern.css";
import ResumeLanguageSwitcher from "../components/translation/ResumeLanguageSwitcher";
import { browserName, useEditLease } from "../../../app/storage/useEditLease";

export default function ResumeDocumentEditorRoute() {
  const { resumeId } = useParams();

  return <ResumeDocumentEditorSession key={resumeId ?? "missing"} resumeId={resumeId} />;
}

function ResumeDocumentEditorSession({ resumeId }: { resumeId?: string }) {
  const navigate = useNavigate();
  const model = useResumeDocumentEditorViewModel(resumeId, navigate);
  const editLease = useEditLease(`resume:${resumeId ?? "missing"}`, model.flushDraft, () => window.location.reload());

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

  const draft = model.draft;

  return (
    <div className="resume-shared-edit-session">
      <div className="resume-shared-edit-session__controls" role="group" aria-label="Open this editor in another browser">
        {editLease.browsers.map((browser) => <button key={browser.id} type="button" className="c-button c-button--secondary" disabled={!editLease.canEdit || editLease.busy} onClick={() => void editLease.openInBrowser(browser.id)}>Open in {browser.name}</button>)}
        {editLease.error ? <span role="alert">{editLease.error}</span> : null}
      </div>
      <div inert={!editLease.canEdit}>
    <ResumeDocumentEditorView
      draft={draft}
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
      onPrint={async () => {
        await model.flushDraft();
        navigate(`/resume/my/${draft.id}/print`);
      }}
      languageControls={<ResumeLanguageSwitcher source={{ kind: "document", document: draft }} surface="editor" beforeLeave={model.flushDraft} />}
    />
      </div>
      {!editLease.canEdit && editLease.otherBrowser ? <div className="resume-shared-edit-session__overlay" role="status"><span>The content being edited is currently open in {editLease.otherBrowser}. To avoid conflicts, {browserName()} is now in read-only mode.{editLease.error ? <><br />{editLease.error}</> : null}</span></div> : null}
    </div>
  );
}
