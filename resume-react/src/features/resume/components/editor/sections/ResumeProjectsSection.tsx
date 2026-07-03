import type { ResumeDocument } from "../../../../../content/types";
import ResumeField from "../fields/ResumeField";
import ResumeTextAreaField from "../fields/ResumeTextAreaField";
import ArrayItemToolbar from "../shared/ArrayItemToolbar";
import ResumeSectionCard from "../shared/ResumeSectionCard";
import StringListEditor from "../shared/StringListEditor";
import type { DraftUpdater } from "../../../viewmodels/useResumeDocumentEditorViewModel";
import { moveItem, removeItem, replaceItem } from "../../../viewmodels/useResumeDocumentEditorViewModel";

export default function ResumeProjectsSection({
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
          onClick={() =>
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
            }))
          }
        >
          Add Project
        </button>
      </div>

      {draft.projects.length ? (
        draft.projects.map((project, projectIndex) => (
          <section key={`project-${projectIndex}`} className="c-card c-card--soft pg-resume-editor__array-item">
            <ArrayItemToolbar
              canMoveUp={projectIndex > 0}
              canMoveDown={projectIndex < draft.projects.length - 1}
              onMoveUp={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  projects: moveItem(current.projects, projectIndex, -1),
                }))
              }
              onMoveDown={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  projects: moveItem(current.projects, projectIndex, 1),
                }))
              }
              onRemove={() =>
                onUpdateDraft((current) => ({
                  ...current,
                  projects: removeItem(current.projects, projectIndex),
                }))
              }
            />

            <div className="o-grid" data-columns="2">
              <ResumeField
                label="Project Title"
                value={project.title}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    projects: replaceItem(current.projects, projectIndex, {
                      ...project,
                      title: value,
                    }),
                  }))
                }
              />
              <ResumeField
                label="Time"
                value={project.time}
                onChange={(value) =>
                  onUpdateDraft((current) => ({
                    ...current,
                    projects: replaceItem(current.projects, projectIndex, {
                      ...project,
                      time: value,
                    }),
                  }))
                }
              />
            </div>

            <ResumeField
              label="Tech Stack"
              value={project.tech}
              onChange={(value) =>
                onUpdateDraft((current) => ({
                  ...current,
                  projects: replaceItem(current.projects, projectIndex, {
                    ...project,
                    tech: value,
                  }),
                }))
              }
            />
            <ResumeField
              label="Git Repository URL"
              value={project.repoUrl ?? ""}
              onChange={(value) =>
                onUpdateDraft((current) => ({
                  ...current,
                  projects: replaceItem(current.projects, projectIndex, {
                    ...project,
                    repoUrl: value,
                  }),
                }))
              }
            />

            <ResumeTextAreaField
              label="Summary"
              value={project.summary}
              onChange={(value) =>
                onUpdateDraft((current) => ({
                  ...current,
                  projects: replaceItem(current.projects, projectIndex, {
                    ...project,
                    summary: value,
                  }),
                }))
              }
            />

            <StringListEditor
              label="Contributions"
              items={project.contribution}
              emptyLabel="Add project contribution bullets."
              addLabel="Add Bullet"
              placeholder="Concrete project contribution"
              onChange={(items) =>
                onUpdateDraft((current) => ({
                  ...current,
                  projects: replaceItem(current.projects, projectIndex, {
                    ...project,
                    contribution: items,
                  }),
                }))
              }
            />
          </section>
        ))
      ) : (
        <p className="p-resume-hero__meta">No projects yet.</p>
      )}
    </ResumeSectionCard>
  );
}
