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

export default function ResumeProjectsSection({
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
  const activeProject = draft.projects[activeIndex];

  return (
    <ResumeSectionCard
      id="editor-projects"
      title="Projects"
      visible={draft.sectionVisibility.projects}
      onToggle={onToggle}
    >
      <div className="pg-resume-editor__section-header">
        <h4>Projects</h4>
        <button
          type="button"
          className="c-button c-button--secondary"
          onClick={() => {
            onUpdateDraft((current) => ({
              ...current,
              projects: [
                ...current.projects,
                {
                  title: "",
                  time: "",
                  tech: "",
                  repoUrl: "",
                  summary: "",
                  contribution: [],
                },
              ],
            }));
            onSelectIndex(draft.projects.length);
          }}
        >
          Add Project
        </button>
      </div>

      {draft.projects.length ? (
        <div className="pg-resume-editor__collection">
          <ResumeEditorTabs
            ariaLabel="Project entries"
            items={draft.projects.map((project, projectIndex) => ({
              id: `project-${projectIndex}`,
              label: project.title || `Project ${projectIndex + 1}`,
              meta: project.time || undefined,
            }))}
            activeIndex={activeIndex}
            onSelect={onSelectIndex}
          />

          {activeProject ? (
            <ResumeEditorEntryShell
              eyebrow={`Project ${activeIndex + 1} of ${draft.projects.length}`}
              title={activeProject.title || "Untitled project"}
              summary="Edit one project at a time while keeping the preview visible beside the form."
              toolbar={
                <ArrayItemToolbar
                  canMoveUp={activeIndex > 0}
                  canMoveDown={activeIndex < draft.projects.length - 1}
                  onMoveUp={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      projects: moveItem(current.projects, activeIndex, -1),
                    }));
                    onSelectIndex(activeIndex - 1);
                  }}
                  onMoveDown={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      projects: moveItem(current.projects, activeIndex, 1),
                    }));
                    onSelectIndex(activeIndex + 1);
                  }}
                  onRemove={() => {
                    onUpdateDraft((current) => ({
                      ...current,
                      projects: removeItem(current.projects, activeIndex),
                    }));
                    onSelectIndex(getNextIndexAfterRemove(draft.projects.length, activeIndex));
                  }}
                />
              }
            >
            <div className="o-grid" data-columns="2">
              <ResumeField
                label="Project Title"
                value={activeProject.title}
                previewTargetId={`projects.${activeIndex}.heading`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    projects: replaceItem(current.projects, activeIndex, {
                      ...activeProject,
                      title: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Time"
                value={activeProject.time}
                previewTargetId={`projects.${activeIndex}.heading`}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    projects: replaceItem(current.projects, activeIndex, {
                      ...activeProject,
                      time: value,
                    }),
                  }))
                }
              />
            </div>

            <ResumeField
              label="Tech Stack"
              value={activeProject.tech}
              previewTargetId={`projects.${activeIndex}.tech`}
              onChange={(value) =>
                onUpdateDraft((current) => ({
                  ...current,
                  projects: replaceItem(current.projects, activeIndex, {
                    ...activeProject,
                    tech: value,
                  }),
                }))
              }
            />
            <ResumeField
              label="Git Repository URL"
              value={activeProject.repoUrl ?? ""}
              previewTargetId={`projects.${activeIndex}.repo`}
              onChange={(value) =>
                onUpdateDraft((current) => ({
                  ...current,
                  projects: replaceItem(current.projects, activeIndex, {
                    ...activeProject,
                    repoUrl: value,
                  }),
                }))
              }
            />

            <ResumeTextAreaField
              label="Summary"
              value={activeProject.summary}
              previewTargetId={`projects.${activeIndex}.summary`}
              onChange={(value) =>
                onUpdateDraft((current) => ({
                  ...current,
                  projects: replaceItem(current.projects, activeIndex, {
                    ...activeProject,
                    summary: value,
                  }),
                }))
              }
            />

            <StringListEditor
              label="Contributions"
              items={activeProject.contribution}
              previewTargetId={`projects.${activeIndex}.contributions`}
              emptyLabel="Add project contribution bullets."
              addLabel="Add Bullet"
              placeholder="Concrete project contribution"
              onChange={(items) =>
                onUpdateDraft((current) => ({
                  ...current,
                  projects: replaceItem(current.projects, activeIndex, {
                    ...activeProject,
                    contribution: items,
                  }),
                }))
              }
            />
            </ResumeEditorEntryShell>
          ) : null}
        </div>
      ) : (
        <p className="p-resume-hero__meta">No projects yet.</p>
      )}
    </ResumeSectionCard>
  );
}
