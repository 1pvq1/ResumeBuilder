import type { ResumeDocument } from "../../../../../content/types";
import ResumeField from "../fields/ResumeField";
import ArrayItemToolbar from "../shared/ArrayItemToolbar";
import ResumeSectionCard from "../shared/ResumeSectionCard";
import StringListEditor from "../shared/StringListEditor";
import type { DraftUpdater } from "../../../viewmodels/useResumeDocumentEditorViewModel";
import { moveItem, removeItem, replaceItem } from "../../../viewmodels/useResumeDocumentEditorViewModel";

export default function ResumeEducationSection({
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
          onClick={() =>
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
            }))
          }
        >
          Add Education
        </button>
      </div>

      {draft.education.length ? (
        draft.education.map((education, educationIndex) => (
          <section key={`education-${educationIndex}`} className="c-card c-card--soft pg-resume-editor__array-item">
            <ArrayItemToolbar
              canMoveUp={educationIndex > 0}
              canMoveDown={educationIndex < draft.education.length - 1}
              onMoveUp={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  education: moveItem(current.education, educationIndex, -1),
                }))
              }
              onMoveDown={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  education: moveItem(current.education, educationIndex, 1),
                }))
              }
              onRemove={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  education: removeItem(current.education, educationIndex),
                }))
              }
            />

            <div className="o-grid" data-columns="2">
              <ResumeField
                label="School"
                value={education.school}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    education: replaceItem(current.education, educationIndex, {
                      ...education,
                      school: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Major"
                value={education.major}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    education: replaceItem(current.education, educationIndex, {
                      ...education,
                      major: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Degree"
                value={education.degree}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    education: replaceItem(current.education, educationIndex, {
                      ...education,
                      degree: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Time"
                value={education.time}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    education: replaceItem(current.education, educationIndex, {
                      ...education,
                      time: value,
                    }),
                  }))
                }
              />
            </div>

            <StringListEditor
              label="Highlights"
              items={education.details}
              emptyLabel="Add academic details, highlights, or notes."
              addLabel="Add Highlight"
              placeholder="Highlight or academic note"
              onChange={(items) =>
                onUpdateDraft((current) => ({
                  ...current,
                  education: replaceItem(current.education, educationIndex, {
                    ...education,
                    details: items,
                  }),
                }))
              }
            />
          </section>
        ))
      ) : (
        <p className="p-resume-hero__meta">No education entries yet.</p>
      )}
    </ResumeSectionCard>
  );
}
