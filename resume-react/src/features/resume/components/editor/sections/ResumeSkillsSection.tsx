import type { ResumeDocument } from "../../../../../content/types";
import ResumeField from "../fields/ResumeField";
import ArrayItemToolbar from "../shared/ArrayItemToolbar";
import ResumeSectionCard from "../shared/ResumeSectionCard";
import StringListEditor from "../shared/StringListEditor";
import TagValueEditor from "../shared/TagValueEditor";
import type { DraftUpdater } from "../../../viewmodels/useResumeDocumentEditorViewModel";
import { moveItem, removeItem, replaceItem } from "../../../viewmodels/useResumeDocumentEditorViewModel";

export default function ResumeSkillsSection({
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
      id="editor-skills"
      title="Skills"
      visible={draft.sectionVisibility.skills}
      onToggle={onToggle}
    >
      <div className="pg-resume-editor__section-header">
        <h4>Skill Groups</h4>
        <button
          type="button"
          className="c-button c-button--secondary"
          onClick={() =>
            onUpdateDraft((current) => ({
              ...current,
              skills: [
                ...current.skills,
                {
                  group: "",
                  items: [],
                },
              ],
            }))
          }
        >
          Add Group
        </button>
      </div>

      {draft.skills.length ? (
        draft.skills.map((group, groupIndex) => (
          <section key={`skill-group-${groupIndex}`} className="c-card c-card--soft pg-resume-editor__array-item">
            <ArrayItemToolbar
              canMoveUp={groupIndex > 0}
              canMoveDown={groupIndex < draft.skills.length - 1}
              onMoveUp={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  skills: moveItem(current.skills, groupIndex, -1),
                }))
              }
              onMoveDown={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  skills: moveItem(current.skills, groupIndex, 1),
                }))
              }
              onRemove={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  skills: removeItem(current.skills, groupIndex),
                }))
              }
            />

            <ResumeField
              label="Group Title"
              value={group.group}
              onChange={(value) =>
                onUpdateDraft((current) => ({
                  ...current,
                  skills: replaceItem(current.skills, groupIndex, {
                    ...group,
                    group: value,
                  }),
                }))
              }
            />

            <div className="pg-resume-editor__section-header">
              <h4>Skill Items</h4>
              <button
                type="button"
                className="c-button c-button--secondary"
                onClick={() =>
                  onUpdateDraft((current) => ({
                    ...current,
                    skills: replaceItem(current.skills, groupIndex, {
                      ...group,
                      items: [
                        ...group.items,
                        {
                          title: "",
                          list: [],
                          description: [],
                        },
                      ],
                    }),
                  }))
                }
              >
                Add Skill Item
              </button>
            </div>

            {group.items.map((item, itemIndex) => (
              <div key={`skill-item-${itemIndex}`} className="c-card pg-resume-editor__array-item">
                <ArrayItemToolbar
                  canMoveUp={itemIndex > 0}
                  canMoveDown={itemIndex < group.items.length - 1}
                  onMoveUp={() =>
                    onUpdateDraft((current) => ({
                      ...current,
                      skills: replaceItem(current.skills, groupIndex, {
                        ...group,
                        items: moveItem(group.items, itemIndex, -1),
                      }),
                    }))
                  }
                  onMoveDown={() =>
                    onUpdateDraft((current) => ({
                      ...current,
                      skills: replaceItem(current.skills, groupIndex, {
                        ...group,
                        items: moveItem(group.items, itemIndex, 1),
                      }),
                    }))
                  }
                  onRemove={() =>
                    onUpdateDraft((current) => ({
                      ...current,
                      skills: replaceItem(current.skills, groupIndex, {
                        ...group,
                        items: removeItem(group.items, itemIndex),
                      }),
                    }))
                  }
                />

                <ResumeField
                  label="Skill Title"
                  value={item.title}
                  onChange={(value) =>
                    onUpdateDraft((current) => ({
                      ...current,
                      skills: replaceItem(current.skills, groupIndex, {
                        ...group,
                        items: replaceItem(group.items, itemIndex, {
                          ...item,
                          title: value,
                        }),
                      }),
                    }))
                  }
                />

                <TagValueEditor
                  label="Tags"
                  items={item.list}
                  emptyLabel="Add technology or skill tags for this item."
                  onChange={(items) =>
                    onUpdateDraft((current) => ({
                      ...current,
                      skills: replaceItem(current.skills, groupIndex, {
                        ...group,
                        items: replaceItem(group.items, itemIndex, {
                          ...item,
                          list: items,
                        }),
                      }),
                    }))
                  }
                />

                <StringListEditor
                  label="Supporting Notes"
                  items={item.description ?? []}
                  emptyLabel="Add optional bullet points for this skill item."
                  addLabel="Add Note"
                  placeholder="Short supporting note"
                  onChange={(items) =>
                    onUpdateDraft((current) => ({
                      ...current,
                      skills: replaceItem(current.skills, groupIndex, {
                        ...group,
                        items: replaceItem(group.items, itemIndex, {
                          ...item,
                          description: items,
                        }),
                      }),
                    }))
                  }
                />
              </div>
            ))}
          </section>
        ))
      ) : (
        <p className="p-resume-hero__meta">No skill groups yet.</p>
      )}
    </ResumeSectionCard>
  );
}
