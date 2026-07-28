import type { ResumeDocument } from "../../../../../content/types";
import ResumeField from "../fields/ResumeField";
import ResumeTextAreaField from "../fields/ResumeTextAreaField";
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

export default function ResumeExperienceSection({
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
  const activeExperience = draft.experience[activeIndex];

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
          onClick={() => {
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
            }));
            onSelectIndex(draft.experience.length);
          }}
        >
          Add Experience
        </button>
      </div>

      {draft.experience.length ? (
        <div className="pg-resume-editor__collection">
          <ResumeEditorTabs
            ariaLabel="Experience entries"
            items={draft.experience.map((experience, experienceIndex) => ({
              id: `experience-${experienceIndex}`,
              label: experience.company || `Experience ${experienceIndex + 1}`,
              meta: experience.role || undefined,
            }))}
            activeIndex={activeIndex}
            onSelect={onSelectIndex}
          />

          {activeExperience ? (
            <ResumeEditorEntryShell
              eyebrow={`Experience ${activeIndex + 1} of ${draft.experience.length}`}
              title={activeExperience.company || "Untitled experience"}
              summary={activeExperience.role || "Focus the editor on a single experience entry."}
              toolbar={
                <ArrayItemToolbar
                  canMoveUp={activeIndex > 0}
                  canMoveDown={activeIndex < draft.experience.length - 1}
                  onMoveUp={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      experience: moveItem(current.experience, activeIndex, -1),
                    }));
                    onSelectIndex(activeIndex - 1);
                  }}
                  onMoveDown={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      experience: moveItem(current.experience, activeIndex, 1),
                    }));
                    onSelectIndex(activeIndex + 1);
                  }}
                  onRemove={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      experience: removeItem(current.experience, activeIndex),
                    }));
                    onSelectIndex(getNextIndexAfterRemove(draft.experience.length, activeIndex));
                  }}
                />
              }
            >
            <div className="o-grid" data-columns="2">
              <ResumeField
                label="Company"
                value={activeExperience.company}
                previewTargetId={`experience.${activeIndex}.heading`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    experience: replaceItem(current.experience, activeIndex, {
                      ...activeExperience,
                      company: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Role"
                value={activeExperience.role}
                previewTargetId={`experience.${activeIndex}.role`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    experience: replaceItem(current.experience, activeIndex, {
                      ...activeExperience,
                      role: value,
                    }),
                  }))
                }
              />
            </div>

            <ResumeField
              label="Time"
              value={activeExperience.time}
              previewTargetId={`experience.${activeIndex}.heading`}
              onChange={(value) =>
                onUpdateDraft((current) => ({
                  ...current,
                  experience: replaceItem(current.experience, activeIndex, {
                    ...activeExperience,
                    time: value,
                  }),
                }))
              }
            />

            <ResumeTextAreaField
              label="Summary"
              value={activeExperience.summary}
              previewTargetId={`experience.${activeIndex}.summary`}
              onChange={(value) =>
                onUpdateDraft((current) => ({
                  ...current,
                  experience: replaceItem(current.experience, activeIndex, {
                    ...activeExperience,
                    summary: value,
                  }),
                }))
              }
            />

            <StringListEditor
              label="Detail Bullets"
              items={activeExperience.details}
              previewTargetId={`experience.${activeIndex}.details`}
              emptyLabel="Add specific accomplishments or responsibilities."
              addLabel="Add Bullet"
              placeholder="Specific accomplishment or responsibility"
              onChange={(items) =>
                onUpdateDraft((current) => ({
                  ...current,
                  experience: replaceItem(current.experience, activeIndex, {
                    ...activeExperience,
                    details: items,
                  }),
                }))
              }
            />
            </ResumeEditorEntryShell>
          ) : null}
        </div>
      ) : (
        <p className="p-resume-hero__meta">No experience entries yet.</p>
      )}
    </ResumeSectionCard>
  );
}
