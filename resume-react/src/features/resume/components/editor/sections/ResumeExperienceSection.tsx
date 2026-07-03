import type { ResumeDocument } from "../../../../../content/types";
import ResumeField from "../fields/ResumeField";
import ResumeTextAreaField from "../fields/ResumeTextAreaField";
import ArrayItemToolbar from "../shared/ArrayItemToolbar";
import ResumeSectionCard from "../shared/ResumeSectionCard";
import StringListEditor from "../shared/StringListEditor";
import type { DraftUpdater } from "../../../viewmodels/useResumeDocumentEditorViewModel";
import { moveItem, removeItem, replaceItem } from "../../../viewmodels/useResumeDocumentEditorViewModel";

export default function ResumeExperienceSection({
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
      id="editor-experience"
      title="Experience"
      visible={draft.sectionVisibility.experience}
      onToggle={onToggle}
    >
      <div className="pg-resume-editor__section-header">
        <h4>Experience Entries</h4>
        <button
          type="button"
          className="c-button c-button--secondary"
          onClick={() =>
            onUpdateDraft((current) => ({
              ...current,
              experience: [
                ...current.experience,
                {
                  company: "",
                  role: "",
                  time: "",
                  summary: "",
                  details: [],
                },
              ],
            }))
          }
        >
          Add Experience
        </button>
      </div>

      {draft.experience.length ? (
        draft.experience.map((experience, experienceIndex) => (
          <section key={`experience-${experienceIndex}`} className="c-card c-card--soft pg-resume-editor__array-item">
            <ArrayItemToolbar
              canMoveUp={experienceIndex > 0}
              canMoveDown={experienceIndex < draft.experience.length - 1}
              onMoveUp={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  experience: moveItem(current.experience, experienceIndex, -1),
                }))
              }
              onMoveDown={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  experience: moveItem(current.experience, experienceIndex, 1),
                }))
              }
              onRemove={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  experience: removeItem(current.experience, experienceIndex),
                }))
              }
            />

            <div className="o-grid" data-columns="2">
              <ResumeField
                label="Company"
                value={experience.company}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    experience: replaceItem(current.experience, experienceIndex, {
                      ...experience,
                      company: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Role"
                value={experience.role}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    experience: replaceItem(current.experience, experienceIndex, {
                      ...experience,
                      role: value,
                    }),
                  }))
                }
              />
            </div>

            <ResumeField
              label="Time"
              value={experience.time}
              onChange={(value) =>
                onUpdateDraft((current) => ({
                  ...current,
                  experience: replaceItem(current.experience, experienceIndex, {
                    ...experience,
                    time: value,
                  }),
                }))
              }
            />

            <ResumeTextAreaField
              label="Summary"
              value={experience.summary}
              onChange={(value) =>
                onUpdateDraft((current) => ({
                  ...current,
                  experience: replaceItem(current.experience, experienceIndex, {
                    ...experience,
                    summary: value,
                  }),
                }))
              }
            />

            <StringListEditor
              label="Detail Bullets"
              items={experience.details}
              emptyLabel="Add specific accomplishments or responsibilities."
              addLabel="Add Bullet"
              placeholder="Specific accomplishment or responsibility"
              onChange={(items) =>
                onUpdateDraft((current) => ({
                  ...current,
                  experience: replaceItem(current.experience, experienceIndex, {
                    ...experience,
                    details: items,
                  }),
                }))
              }
            />
          </section>
        ))
      ) : (
        <p className="p-resume-hero__meta">No experience entries yet.</p>
      )}
    </ResumeSectionCard>
  );
}
