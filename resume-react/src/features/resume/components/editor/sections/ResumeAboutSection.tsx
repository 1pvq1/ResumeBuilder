import type { ResumeDocument } from "../../../../../content/types";
import ResumeSectionCard from "../shared/ResumeSectionCard";
import ResumeField from "../fields/ResumeField";
import ResumeTextAreaField from "../fields/ResumeTextAreaField";
import type { DraftUpdater } from "../../../viewmodels/useResumeDocumentEditorViewModel";

export default function ResumeAboutSection({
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
      id="editor-about"
      title="About"
      visible={draft.sectionVisibility.about}
      onToggle={onToggle}
    >
      <div className="o-grid" data-columns="2">
        <ResumeField
          label="Name"
          value={draft.about.name}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, name: value } }))
          }
        />
        <ResumeField
          label="Displayed Title"
          value={draft.about.title}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, title: value } }))
          }
        />
        <ResumeField
          label="Email"
          value={draft.about.email}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, email: value } }))
          }
        />
        <ResumeField
          label="Phone"
          value={draft.about.phone}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, phone: value } }))
          }
        />
        <ResumeField
          label="GitHub URL"
          value={draft.about.github}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, github: value } }))
          }
        />
        <ResumeField
          label="Avatar URL"
          value={draft.about.avatar}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, avatar: value } }))
          }
        />
      </div>

      <ResumeTextAreaField
        label="Summary"
        value={draft.about.description}
        onChange={(value) =>
          onUpdateDraft((current) => ({ ...current, about: { ...current.about, description: value } }))
        }
        rows={5}
      />
    </ResumeSectionCard>
  );
}
