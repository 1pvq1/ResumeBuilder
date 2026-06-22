import type { ResumeDocument } from "../../../../../content/types";
import ResumeField from "../fields/ResumeField";
import ArrayItemToolbar from "../shared/ArrayItemToolbar";
import ResumeSectionCard from "../shared/ResumeSectionCard";
import type { DraftUpdater } from "../../../viewmodels/useResumeDocumentEditorViewModel";
import { moveItem, removeItem, replaceItem } from "../../../viewmodels/useResumeDocumentEditorViewModel";

export default function ResumeCertificatesSection({
  draft,
  onUpdateDraft,
  onToggle,
}: {
  draft: ResumeDocument;
  onUpdateDraft: DraftUpdater;
  onToggle: () => void;
}) {
  return (
    <ResumeSectionCard
      id="editor-certificates"
      title="Certificates"
      visible={draft.sectionVisibility.certificates}
      onToggle={onToggle}
    >
      <div className="pg-resume-editor__section-header">
        <h4>Certificates</h4>
        <button
          type="button"
          className="c-button c-button--secondary"
          onClick={() =>
            onUpdateDraft((current) => ({
              ...current,
              certificates: [
                ...current.certificates,
                {
                  name: "",
                  org: "",
                  time: "",
                  img: "",
                  id: "",
                },
              ],
            }))
          }
        >
          Add Certificate
        </button>
      </div>

      {draft.certificates.length ? (
        draft.certificates.map((certificate, certificateIndex) => (
          <section key={`certificate-${certificateIndex}`} className="c-card c-card--soft pg-resume-editor__array-item">
            <ArrayItemToolbar
              canMoveUp={certificateIndex > 0}
              canMoveDown={certificateIndex < draft.certificates.length - 1}
              onMoveUp={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  certificates: moveItem(current.certificates, certificateIndex, -1),
                }))
              }
              onMoveDown={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  certificates: moveItem(current.certificates, certificateIndex, 1),
                }))
              }
              onRemove={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  certificates: removeItem(current.certificates, certificateIndex),
                }))
              }
            />

            <div className="o-grid" data-columns="2">
              <ResumeField
                label="Certificate Name"
                value={certificate.name}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    certificates: replaceItem(current.certificates, certificateIndex, {
                      ...certificate,
                      name: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Organization"
                value={certificate.org ?? ""}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    certificates: replaceItem(current.certificates, certificateIndex, {
                      ...certificate,
                      org: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Time"
                value={certificate.time ?? ""}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    certificates: replaceItem(current.certificates, certificateIndex, {
                      ...certificate,
                      time: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Credential ID"
                value={certificate.id ?? ""}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    certificates: replaceItem(current.certificates, certificateIndex, {
                      ...certificate,
                      id: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Image Path"
                value={certificate.img ?? ""}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    certificates: replaceItem(current.certificates, certificateIndex, {
                      ...certificate,
                      img: value,
                    }),
                  }))
                }
              />
            </div>
          </section>
        ))
      ) : (
        <p className="p-resume-hero__meta">No certificates yet.</p>
      )}
    </ResumeSectionCard>
  );
}
