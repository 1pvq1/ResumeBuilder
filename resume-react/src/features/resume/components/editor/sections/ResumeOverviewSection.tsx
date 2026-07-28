import type { ResumeDocument } from "../../../../../content/types";
import ResumeSectionCard from "../shared/ResumeSectionCard";
import ResumeField from "../fields/ResumeField";
import ResumeTextAreaField from "../fields/ResumeTextAreaField";
import type { DraftUpdater } from "../../../viewmodels/useResumeDocumentEditorViewModel";

function formatTimestamp(value: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export default function ResumeOverviewSection({
  draft,
  onUpdateDraft,
}: {
  draft: ResumeDocument;
  onUpdateDraft: DraftUpdater;
}) {
  return (
    <ResumeSectionCard id="editor-overview" title="Overview">
      <div className="o-grid" data-columns="2">
        <ResumeField
          label="Internal Resume Title"
          value={draft.title}
          onChange={(value) => onUpdateDraft((current) => ({ ...current, title: value }))}
        />
        <ResumeField
          label="Target Role"
          value={draft.targetRole}
          previewTargetId="about.summary"
          onChange={(value) => onUpdateDraft((current) => ({ ...current, targetRole: value }))}
        />
      </div>

      <div className="pg-resume-editor__inline-meta">
        <span>Source template: {draft.sourceTemplateId ?? "Blank draft"}</span>
        <span>Created {formatTimestamp(draft.createdAt)}</span>
        <span>Updated {formatTimestamp(draft.updatedAt)}</span>
      </div>

      <ResumeTextAreaField
        label="Footer Description"
        value={draft.footer.description}
        onChange={(value) =>
          onUpdateDraft((current) => ({
            ...current,
            footer: { ...current.footer, description: value },
          }))
        }
        rows={3}
      />
    </ResumeSectionCard>
  );
}
