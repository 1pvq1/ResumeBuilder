import type { ResumeDocument } from "../../../../../content/types";
import ResumeField from "../fields/ResumeField";
import ArrayItemToolbar from "../shared/ArrayItemToolbar";
import ResumeEditorEntryShell from "../shared/ResumeEditorEntryShell";
import ResumeEditorTabs from "../shared/ResumeEditorTabs";
import ResumeSectionCard from "../shared/ResumeSectionCard";
import StringListEditor from "../shared/StringListEditor";
import type { DraftUpdater } from "../../../viewmodels/useResumeDocumentEditorViewModel";
import { moveItem, removeItem, replaceItem } from "../../../viewmodels/useResumeDocumentEditorViewModel";

function getNextIndexAfterRemove(length: number, currentIndex: number) {
  return Math.max(0, Math.min(currentIndex, length - 2));
}

export default function ResumeEducationSection({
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
  const activeEducation = draft.education[activeIndex];

  return (
    <ResumeSectionCard
      id="editor-education"
      title="Education"
      visible={draft.sectionVisibility.education}
      onToggle={onToggle}
    >
      <div className="pg-resume-editor__section-header">
        <h4>Education Entries</h4>
        <button
          type="button"
          className="c-button c-button--secondary"
          onClick={() => {
            onUpdateDraft((current) => ({
              ...current,
              education: [
                ...current.education,
                {
                  school: "",
                  major: "",
                  degree: "",
                  time: "",
                  details: [],
                },
              ],
            }));
            onSelectIndex(draft.education.length);
          }}
        >
          Add Education
        </button>
      </div>

      {draft.education.length ? (
        <div className="pg-resume-editor__collection">
          <ResumeEditorTabs
            ariaLabel="Education entries"
            items={draft.education.map((education, educationIndex) => ({
              id: `education-${educationIndex}`,
              label: education.school || `Education ${educationIndex + 1}`,
              meta: education.degree || undefined,
            }))}
            activeIndex={activeIndex}
            onSelect={onSelectIndex}
          />

          {activeEducation ? (
            <ResumeEditorEntryShell
              eyebrow={`Education ${activeIndex + 1} of ${draft.education.length}`}
              title={activeEducation.school || "Untitled education"}
              summary={activeEducation.major || "Edit one education entry without scanning a long stacked form."}
              toolbar={
                <ArrayItemToolbar
                  canMoveUp={activeIndex > 0}
                  canMoveDown={activeIndex < draft.education.length - 1}
                  onMoveUp={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      education: moveItem(current.education, activeIndex, -1),
                    }));
                    onSelectIndex(activeIndex - 1);
                  }}
                  onMoveDown={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      education: moveItem(current.education, activeIndex, 1),
                    }));
                    onSelectIndex(activeIndex + 1);
                  }}
                  onRemove={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      education: removeItem(current.education, activeIndex),
                    }));
                    onSelectIndex(getNextIndexAfterRemove(draft.education.length, activeIndex));
                  }}
                />
              }
            >
            <div className="o-grid" data-columns="2">
              <ResumeField
                label="School"
                value={activeEducation.school}
                previewTargetId={`education.${activeIndex}.heading`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    education: replaceItem(current.education, activeIndex, {
                      ...activeEducation,
                      school: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Major"
                value={activeEducation.major}
                previewTargetId={`education.${activeIndex}.degree`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    education: replaceItem(current.education, activeIndex, {
                      ...activeEducation,
                      major: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Degree"
                value={activeEducation.degree}
                previewTargetId={`education.${activeIndex}.degree`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    education: replaceItem(current.education, activeIndex, {
                      ...activeEducation,
                      degree: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Time"
                value={activeEducation.time}
                previewTargetId={`education.${activeIndex}.heading`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    education: replaceItem(current.education, activeIndex, {
                      ...activeEducation,
                      time: value,
                    }),
                  }))
                }
              />
            </div>

            <StringListEditor
              label="Highlights"
              items={activeEducation.details}
              previewTargetId={`education.${activeIndex}.details`}
              emptyLabel="Add academic details, highlights, or notes."
              addLabel="Add Highlight"
              placeholder="Highlight or academic note"
              onChange={(items) =>
                onUpdateDraft((current) => ({
                  ...current,
                  education: replaceItem(current.education, activeIndex, {
                    ...activeEducation,
                    details: items,
                  }),
                }))
              }
            />
            </ResumeEditorEntryShell>
          ) : null}
        </div>
      ) : (
        <p className="p-resume-hero__meta">No education entries yet.</p>
      )}
    </ResumeSectionCard>
  );
}
