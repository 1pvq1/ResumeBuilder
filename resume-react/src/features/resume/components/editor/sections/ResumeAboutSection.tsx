import type { ResumeDocument } from "../../../../../content/types";
import ResumeSectionCard from "../shared/ResumeSectionCard";
import ResumeField from "../fields/ResumeField";
import ResumeSelectField from "../fields/ResumeSelectField";
import ResumeTextAreaField from "../fields/ResumeTextAreaField";
import type { DraftUpdater } from "../../../viewmodels/useResumeDocumentEditorViewModel";
import { describeResumeNameStyle, formatResumeDisplayName, resumeEnglishNameStyleOptions } from "../../../resumeIdentity";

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
      <p className="p-resume-hero__meta">
        Skills and expertise tags in About are derived automatically from the Skills section.
      </p>

      <div className="o-grid" data-columns="2">
        <ResumeField
          label="Avatar URL"
          value={draft.about.avatar}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, avatar: value } }))
          }
        />
        <ResumeField
          label="Fallback Display Name"
          value={draft.about.name}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, name: value } }))
          }
          placeholder="Used when structured English name fields are incomplete"
        />
        <ResumeField
          label="Displayed Title"
          value={draft.about.title}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, title: value } }))
          }
        />
      </div>

      <div className="o-grid" data-columns="2">
        <ResumeSelectField
          label="English Name Style"
          value={draft.about.englishNameStyle}
          options={resumeEnglishNameStyleOptions}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, englishNameStyle: value } }))
          }
        />
        <ResumeField
          label="Preferred English Name"
          value={draft.about.englishPreferredName}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, englishPreferredName: value } }))
          }
          placeholder="Optional regional preferred name"
        />
        <ResumeField
          label="Given Name"
          value={draft.about.englishGivenName}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, englishGivenName: value } }))
          }
        />
        <ResumeField
          label="Middle Name"
          value={draft.about.englishMiddleName}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, englishMiddleName: value } }))
          }
        />
        <ResumeField
          label="Family Name"
          value={draft.about.englishFamilyName}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, englishFamilyName: value } }))
          }
        />
      </div>

      <p className="p-resume-hero__meta">
        Name preview ({describeResumeNameStyle(draft.about.englishNameStyle)}): {formatResumeDisplayName(draft.about) || "Add structured English name details to preview formatting."}
      </p>

      <ResumeTextAreaField
        label="Personal Bio"
        value={draft.about.description}
        onChange={(value) =>
          onUpdateDraft((current) => ({ ...current, about: { ...current.about, description: value } }))
        }
        rows={5}
      />

      <div className="o-grid" data-columns="2">
        <ResumeField
          label="Email"
          value={draft.about.email}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, email: value } }))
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
          label="Phone"
          value={draft.about.phone}
          onChange={(value) =>
            onUpdateDraft((current) => ({ ...current, about: { ...current.about, phone: value } }))
          }
        />
      </div>
    </ResumeSectionCard>
  );
}
