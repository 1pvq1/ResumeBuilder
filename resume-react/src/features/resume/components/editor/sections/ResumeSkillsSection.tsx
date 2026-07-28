import type { ResumeDocument } from "../../../../../content/types";
import ResumeField from "../fields/ResumeField";
import ArrayItemToolbar from "../shared/ArrayItemToolbar";
import ResumeEditorEntryShell from "../shared/ResumeEditorEntryShell";
import ResumeEditorTabs from "../shared/ResumeEditorTabs";
import ResumeSectionCard from "../shared/ResumeSectionCard";
import StringListEditor from "../shared/StringListEditor";
import TagValueEditor from "../shared/TagValueEditor";
import type { DraftUpdater } from "../../../viewmodels/useResumeDocumentEditorViewModel";
import { moveItem, removeItem, replaceItem } from "../../../viewmodels/useResumeDocumentEditorViewModel";

function getNextIndexAfterRemove(length: number, currentIndex: number) {
  return Math.max(0, Math.min(currentIndex, length - 2));
}

export default function ResumeSkillsSection({
  draft,
  onUpdateDraft,
  onToggle,
  activeGroupIndex,
  onSelectGroupIndex,
  activeItemIndex,
  onSelectItemIndex,
}: {
  draft: ResumeDocument;
  onUpdateDraft: DraftUpdater;
  onToggle: () => void;
  activeGroupIndex: number;
  onSelectGroupIndex: (index: number) => void;
  activeItemIndex: number;
  onSelectItemIndex: (groupIndex: number, index: number) => void;
}) {
  const activeGroup = draft.skills[activeGroupIndex];
  const activeItem = activeGroup?.items[activeItemIndex];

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
          onClick={() => {
            onUpdateDraft((current) => ({
              ...current,
              skills: [
                ...current.skills,
                {
                  group: "",
                  items: [],
                },
              ],
            }));
            onSelectGroupIndex(draft.skills.length);
            onSelectItemIndex(draft.skills.length, 0);
          }}
        >
          Add Group
        </button>
      </div>

      {draft.skills.length ? (
        <div className="pg-resume-editor__collection">
          <ResumeEditorTabs
            ariaLabel="Skill groups"
            items={draft.skills.map((group, groupIndex) => ({
              id: `skill-group-${groupIndex}`,
              label: group.group || `Group ${groupIndex + 1}`,
              meta: group.items.length ? `${group.items.length} items` : "No items",
            }))}
            activeIndex={activeGroupIndex}
            onSelect={onSelectGroupIndex}
          />

          {activeGroup ? (
            <ResumeEditorEntryShell
              eyebrow={`Group ${activeGroupIndex + 1} of ${draft.skills.length}`}
              title={activeGroup.group || "Untitled skill group"}
              summary="Focus on one skill group at a time and drill into the active skill item below."
              toolbar={
                <ArrayItemToolbar
                  canMoveUp={activeGroupIndex > 0}
                  canMoveDown={activeGroupIndex < draft.skills.length - 1}
                  onMoveUp={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      skills: moveItem(current.skills, activeGroupIndex, -1),
                    }));
                    onSelectGroupIndex(activeGroupIndex - 1);
                    onSelectItemIndex(activeGroupIndex - 1, activeItemIndex);
                  }}
                  onMoveDown={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      skills: moveItem(current.skills, activeGroupIndex, 1),
                    }));
                    onSelectGroupIndex(activeGroupIndex + 1);
                    onSelectItemIndex(activeGroupIndex + 1, activeItemIndex);
                  }}
                  onRemove={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      skills: removeItem(current.skills, activeGroupIndex),
                    }));
                    onSelectGroupIndex(getNextIndexAfterRemove(draft.skills.length, activeGroupIndex));
                  }}
                />
              }
            >
              <ResumeField
                label="Group Title"
                value={activeGroup.group}
                previewTargetId={`skills.${activeGroupIndex}.group`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    skills: replaceItem(current.skills, activeGroupIndex, {
                      ...activeGroup,
                      group: value,
                    }),
                  }))
                }
              />

              <div className="pg-resume-editor__subsection">
                <div className="pg-resume-editor__section-header">
                  <h4>Skill Items</h4>
                  <button
                    type="button"
                    className="c-button c-button--secondary"
                    onClick={() => {
                      onUpdateDraft((current) => ({
                        ...current,
                        skills: replaceItem(current.skills, activeGroupIndex, {
                          ...activeGroup,
                          items: [
                            ...activeGroup.items,
                            {
                              title: "",
                              list: [],
                              description: [],
                            },
                          ],
                        }),
                      }));
                      onSelectItemIndex(activeGroupIndex, activeGroup.items.length);
                    }}
                  >
                    Add Skill Item
                  </button>
                </div>

                {activeGroup.items.length ? (
                  <>
                    <ResumeEditorTabs
                      ariaLabel="Skill items"
                      items={activeGroup.items.map((item, itemIndex) => ({
                        id: `skill-item-${activeGroupIndex}-${itemIndex}`,
                        label: item.title || `Skill ${itemIndex + 1}`,
                        meta: item.list.length ? `${item.list.length} tags` : "No tags",
                      }))}
                      activeIndex={activeItemIndex}
                      onSelect={(index) => onSelectItemIndex(activeGroupIndex, index)}
                      compact
                    />

                    {activeItem ? (
                      <ResumeEditorEntryShell
                        eyebrow={`Skill ${activeItemIndex + 1} of ${activeGroup.items.length}`}
                        title={activeItem.title || "Untitled skill item"}
                        summary="Tags stay compact here so the preview can remain beside the active form."
                        toolbar={
                          <ArrayItemToolbar
                            canMoveUp={activeItemIndex > 0}
                            canMoveDown={activeItemIndex < activeGroup.items.length - 1}
                            onMoveUp={() => {
                              onUpdateDraft((current) => ({
                                ...current,
                                skills: replaceItem(current.skills, activeGroupIndex, {
                                  ...activeGroup,
                                  items: moveItem(activeGroup.items, activeItemIndex, -1),
                                }),
                              }));
                              onSelectItemIndex(activeGroupIndex, activeItemIndex - 1);
                            }}
                            onMoveDown={() => {
                              onUpdateDraft((current) => ({
                                ...current,
                                skills: replaceItem(current.skills, activeGroupIndex, {
                                  ...activeGroup,
                                  items: moveItem(activeGroup.items, activeItemIndex, 1),
                                }),
                              }));
                              onSelectItemIndex(activeGroupIndex, activeItemIndex + 1);
                            }}
                            onRemove={() => {
                              onUpdateDraft((current) => ({
                                ...current,
                                skills: replaceItem(current.skills, activeGroupIndex, {
                                  ...activeGroup,
                                  items: removeItem(activeGroup.items, activeItemIndex),
                                }),
                              }));
                              onSelectItemIndex(activeGroupIndex, getNextIndexAfterRemove(activeGroup.items.length, activeItemIndex));
                            }}
                          />
                        }
                      >
                        <ResumeField
                          label="Skill Title"
                          value={activeItem.title}
                          previewTargetId={`skills.${activeGroupIndex}.item.${activeItemIndex}.title`}
                          onChange={(value) =>
                            onUpdateDraft((current) => ({
                              ...current,
                              skills: replaceItem(current.skills, activeGroupIndex, {
                                ...activeGroup,
                                items: replaceItem(activeGroup.items, activeItemIndex, {
                                  ...activeItem,
                                  title: value,
                                }),
                              }),
                            }))
                          }
                        />

                        <TagValueEditor
                          label="Tags"
                          items={activeItem.list}
                          previewTargetId={`skills.${activeGroupIndex}.item.${activeItemIndex}.tags`}
                          emptyLabel="Add technology or skill tags for this item."
                          onChange={(items) =>
                            onUpdateDraft((current) => ({
                              ...current,
                              skills: replaceItem(current.skills, activeGroupIndex, {
                                ...activeGroup,
                                items: replaceItem(activeGroup.items, activeItemIndex, {
                                  ...activeItem,
                                  list: items,
                                }),
                              }),
                            }))
                          }
                        />

                        <StringListEditor
                          label="Supporting Notes"
                          items={activeItem.description ?? []}
                          previewTargetId={`skills.${activeGroupIndex}.item.${activeItemIndex}.notes`}
                          emptyLabel="Add optional bullet points for this skill item."
                          addLabel="Add Note"
                          placeholder="Short supporting note"
                          onChange={(items) =>
                            onUpdateDraft((current) => ({
                              ...current,
                              skills: replaceItem(current.skills, activeGroupIndex, {
                                ...activeGroup,
                                items: replaceItem(activeGroup.items, activeItemIndex, {
                                  ...activeItem,
                                  description: items,
                                }),
                              }),
                            }))
                          }
                        />
                      </ResumeEditorEntryShell>
                    ) : null}
                  </>
                ) : (
                  <p className="p-resume-hero__meta">No skill items yet. Add one to define the current group.</p>
                )}
              </div>
            </ResumeEditorEntryShell>
          ) : null}
        </div>
      ) : (
        <p className="p-resume-hero__meta">No skill groups yet.</p>
      )}
    </ResumeSectionCard>
  );
}
