import type { ResumeDocument } from "../../../../../content/types";
import ResumeField from "../fields/ResumeField";
import ArrayItemToolbar from "../shared/ArrayItemToolbar";
import ResumeEditorEntryShell from "../shared/ResumeEditorEntryShell";
import ResumeEditorTabs from "../shared/ResumeEditorTabs";
import ResumeSectionCard from "../shared/ResumeSectionCard";
import type { DraftUpdater } from "../../../viewmodels/useResumeDocumentEditorViewModel";
import { moveItem, removeItem, replaceItem } from "../../../viewmodels/useResumeDocumentEditorViewModel";

function getNextIndexAfterRemove(length: number, currentIndex: number) {
  return Math.max(0, Math.min(currentIndex, length - 2));
}

export default function ResumeCertificatesSection({
  draft,
  onUpdateDraft,
  onToggle,
  activeIndex,
  onSelectIndex,
}: {
  draft: ResumeDocument;
  onUpdateDraft: DraftUpdater;
  onToggle: () => void;
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}) {
  const activeCertificate = draft.certificates[activeIndex];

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
          onClick={() => {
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
            }));
            onSelectIndex(draft.certificates.length);
          }}
        >
          Add Certificate
        </button>
      </div>

      {draft.certificates.length ? (
        <div className="pg-resume-editor__collection">
          <ResumeEditorTabs
            ariaLabel="Certificate entries"
            items={draft.certificates.map((certificate, certificateIndex) => ({
              id: `certificate-${certificateIndex}`,
              label: certificate.name || `Certificate ${certificateIndex + 1}`,
              meta: certificate.org || undefined,
            }))}
            activeIndex={activeIndex}
            onSelect={onSelectIndex}
          />

          {activeCertificate ? (
            <ResumeEditorEntryShell
              eyebrow={`Certificate ${activeIndex + 1} of ${draft.certificates.length}`}
              title={activeCertificate.name || "Untitled certificate"}
              summary="Manage a single certificate record and preview it alongside the rendered resume."
              toolbar={
                <ArrayItemToolbar
                  canMoveUp={activeIndex > 0}
                  canMoveDown={activeIndex < draft.certificates.length - 1}
                  onMoveUp={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      certificates: moveItem(current.certificates, activeIndex, -1),
                    }));
                    onSelectIndex(activeIndex - 1);
                  }}
                  onMoveDown={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      certificates: moveItem(current.certificates, activeIndex, 1),
                    }));
                    onSelectIndex(activeIndex + 1);
                  }}
                  onRemove={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      certificates: removeItem(current.certificates, activeIndex),
                    }));
                    onSelectIndex(getNextIndexAfterRemove(draft.certificates.length, activeIndex));
                  }}
                />
              }
            >
            <div className="o-grid" data-columns="2">
              <ResumeField
                label="Certificate Name"
                value={activeCertificate.name}
                previewTargetId={`certificates.${activeIndex}.heading`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    certificates: replaceItem(current.certificates, activeIndex, {
                      ...activeCertificate,
                      name: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Organization"
                value={activeCertificate.org ?? ""}
                previewTargetId={`certificates.${activeIndex}.meta`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    certificates: replaceItem(current.certificates, activeIndex, {
                      ...activeCertificate,
                      org: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Time"
                value={activeCertificate.time ?? ""}
                previewTargetId={`certificates.${activeIndex}.meta`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    certificates: replaceItem(current.certificates, activeIndex, {
                      ...activeCertificate,
                      time: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Credential ID"
                value={activeCertificate.id ?? ""}
                previewTargetId={`certificates.${activeIndex}.meta`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    certificates: replaceItem(current.certificates, activeIndex, {
                      ...activeCertificate,
                      id: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Image Path"
                value={activeCertificate.img ?? ""}
                previewTargetId={`certificates.${activeIndex}.card`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    certificates: replaceItem(current.certificates, activeIndex, {
                      ...activeCertificate,
                      img: value,
                    }),
                  }))
                }
              />
            </div>
            </ResumeEditorEntryShell>
          ) : null}
        </div>
      ) : (
        <p className="p-resume-hero__meta">No certificates yet.</p>
      )}
    </ResumeSectionCard>
  );
}
