import type { ResumeDocument } from "../../../../../content/types";
import ResumeSectionCard from "../shared/ResumeSectionCard";
import ResumeField from "../fields/ResumeField";
import ResumeSelectField from "../fields/ResumeSelectField";
import ResumeTextAreaField from "../fields/ResumeTextAreaField";
import TagValueEditor from "../shared/TagValueEditor";
import type { DraftUpdater } from "../../../viewmodels/useResumeDocumentEditorViewModel";
import { describeResumeNameStyle, formatResumeDisplayName, resumeEnglishNameStyleOptions } from "../../../resumeIdentity";
import { deriveResumeExpertiseFromSkills, resumeExpertiseLimit } from "../../../resumeExpertise";

export default function ResumeAboutSection({
  draft,
  onUpdateDraft,
  onToggle,
}: {
  draft: ResumeDocument;
  onUpdateDraft: DraftUpdater;
  onToggle: () => void;
}) {
  const expertise = draft.about.expertise ?? [];
  const skillSuggestions = deriveResumeExpertiseFromSkills(draft.skills);

  function updateExpertise(nextExpertise: string[]) {
    onUpdateDraft((current) => ({
      ...current,
      about: {
        ...current.about,
        expertise: nextExpertise,
      },
    }));
  }

  function moveExpertise(index: number, direction: "earlier" | "later") {
    const targetIndex = direction === "earlier" ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= expertise.length) {
      return;
    }

    const nextExpertise = [...expertise];
    [nextExpertise[index], nextExpertise[targetIndex]] = [nextExpertise[targetIndex], nextExpertise[index]];
    updateExpertise(nextExpertise);
  }

  function refreshExpertiseFromSkills() {
    if (expertise.length && typeof window !== "undefined" && !window.confirm("Replace the curated About expertise list with tags from Skills?")) {
      return;
    }

    updateExpertise(skillSuggestions);
  }

  return (
    <ResumeSectionCard
      id="editor-about"
      title="About"
      visible={draft.sectionVisibility.about}
      onToggle={onToggle}
    >
      <section className="pg-resume-editor__about-group">
        <header className="pg-resume-editor__about-group-header">
          <h3>Personal Profile</h3>
          <p className="p-resume-hero__meta">Set the profile image, display name, and role used at the top of the resume.</p>
        </header>
        <div className="o-grid" data-columns="2">
          <ResumeField label="Avatar URL" value={draft.about.avatar} previewTargetId="about.avatar" onChange={(value) => onUpdateDraft((current) => ({ ...current, about: { ...current.about, avatar: value } }))} />
          <ResumeField label="Fallback Display Name" value={draft.about.name} previewTargetId="about.name" onChange={(value) => onUpdateDraft((current) => ({ ...current, about: { ...current.about, name: value } }))} placeholder="Used when structured English name fields are incomplete" />
          <ResumeField label="Displayed Title" value={draft.about.title} previewTargetId="about.title" onChange={(value) => onUpdateDraft((current) => ({ ...current, about: { ...current.about, title: value } }))} />
        </div>
        <div className="o-grid" data-columns="2">
          <ResumeSelectField label="English Name Style" value={draft.about.englishNameStyle} previewTargetId="about.nameStyle" options={resumeEnglishNameStyleOptions} onChange={(value) => onUpdateDraft((current) => ({ ...current, about: { ...current.about, englishNameStyle: value } }))} />
          <ResumeField label="Preferred English Name" value={draft.about.englishPreferredName} previewTargetId="about.name" onChange={(value) => onUpdateDraft((current) => ({ ...current, about: { ...current.about, englishPreferredName: value } }))} placeholder="Optional regional preferred name" />
          <ResumeField label="Given Name" value={draft.about.englishGivenName} previewTargetId="about.name" onChange={(value) => onUpdateDraft((current) => ({ ...current, about: { ...current.about, englishGivenName: value } }))} />
          <ResumeField label="Middle Name" value={draft.about.englishMiddleName} previewTargetId="about.name" onChange={(value) => onUpdateDraft((current) => ({ ...current, about: { ...current.about, englishMiddleName: value } }))} />
          <ResumeField label="Family Name" value={draft.about.englishFamilyName} previewTargetId="about.name" onChange={(value) => onUpdateDraft((current) => ({ ...current, about: { ...current.about, englishFamilyName: value } }))} />
        </div>
        <p className="p-resume-hero__meta">Name preview ({describeResumeNameStyle(draft.about.englishNameStyle)}): {formatResumeDisplayName(draft.about) || "Add structured English name details to preview formatting."}</p>
      </section>

      <section className="pg-resume-editor__about-group">
        <header className="pg-resume-editor__about-group-header">
          <h3>Professional Summary</h3>
          <p className="p-resume-hero__meta">Use this space for the personal bio shown beneath the resume title.</p>
        </header>
        <ResumeTextAreaField label="Personal Bio" value={draft.about.description} previewTargetId="about.bio" onChange={(value) => onUpdateDraft((current) => ({ ...current, about: { ...current.about, description: value } }))} rows={5} />
      </section>

      <section className="pg-resume-editor__about-group">
        <header className="pg-resume-editor__about-group-header">
          <h3>Contact Details</h3>
          <p className="p-resume-hero__meta">These values render together in the About contact card.</p>
        </header>
        <div className="o-grid" data-columns="2">
          <ResumeField label="Email" value={draft.about.email} previewTargetId="about.contact.email" onChange={(value) => onUpdateDraft((current) => ({ ...current, about: { ...current.about, email: value } }))} />
          <ResumeField label="GitHub URL" value={draft.about.github} previewTargetId="about.contact.github" onChange={(value) => onUpdateDraft((current) => ({ ...current, about: { ...current.about, github: value } }))} />
          <ResumeField label="Phone" value={draft.about.phone} previewTargetId="about.contact.phone" onChange={(value) => onUpdateDraft((current) => ({ ...current, about: { ...current.about, phone: value } }))} />
        </div>
      </section>

      <section className="pg-resume-editor__about-group">
        <header className="pg-resume-editor__about-group-header">
          <div className="o-stack">
            <h3>Skills &amp; Expertise</h3>
            <p className="p-resume-hero__meta">Curate up to {resumeExpertiseLimit} primary technologies. This showcase remains independent until you refresh it from Skills.</p>
          </div>
          <button type="button" className="c-button c-button--secondary" onClick={refreshExpertiseFromSkills} disabled={!skillSuggestions.length}>
            Refresh from Skills
          </button>
        </header>
        <TagValueEditor
          label="Curated Expertise"
          items={expertise}
          emptyLabel="Add the technologies you want to foreground in the About section."
          placeholder="Type a technology and press Enter"
          maxItems={resumeExpertiseLimit}
          previewTargetId="about.expertise"
          onChange={updateExpertise}
          onMove={moveExpertise}
        />
      </section>
    </ResumeSectionCard>
  );
}
