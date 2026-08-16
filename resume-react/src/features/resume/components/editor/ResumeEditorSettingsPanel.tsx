import type {
  ResumeDesignSettings,
  ResumeSectionAppearanceOverride,
  ResumeSectionId,
} from "../../../../content/types";
import { classNames } from "../../../../shared/lib/classNames";
import { resumeAppearanceOverrideSections } from "../../config";
import {
  resumeAvatarShapeOptions,
  resumeAvatarSizeOptions,
  resumeCardPaddingOptions,
  resumeCardRadiusOptions,
  resumeContentWidthOptions,
  resumeIconProviderOptions,
  resumeSectionSpacingOptions,
  resumeTagDensityOptions,
  resumeTagDisplayModeOptions,
  resumeTagIconProviderOptions,
  resumeTagShapeOptions,
  resumeThemeOptions,
} from "../../resumeDesign";

const GLOBAL_OPTION = "__global__";

function OptionField<T extends string>({
  label,
  value,
  options,
  onSelect,
}: {
  label: string;
  value: T;
  options: Array<{ id: T; label: string }>;
  onSelect: (value: T) => void;
}) {
  return (
    <div className="pg-resume-editor-settings__field">
      <div className="pg-resume-editor-settings__field-header">
        <span className="pg-resume-editor-settings__field-label">{label}</span>
        <span className="pg-resume-editor-settings__field-value">{options.find((option) => option.id === value)?.label ?? value}</span>
      </div>
      <div className="pg-resume-editor-settings__choice-group" role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={classNames(
              "c-button",
              option.id === value ? "c-button--primary" : "c-button--secondary",
              "pg-resume-editor-settings__choice-button",
            )}
            onClick={() => onSelect(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function OverrideOptionField<T extends string>({
  label,
  value,
  options,
  onSelect,
}: {
  label: string;
  value: T | undefined;
  options: Array<{ id: T; label: string }>;
  onSelect: (value: T | undefined) => void;
}) {
  const currentValue = value ?? GLOBAL_OPTION;

  return (
    <OptionField
      label={label}
      value={currentValue}
      options={[
        { id: GLOBAL_OPTION, label: "Use Global" },
        ...options,
      ]}
      onSelect={(nextValue) => onSelect(nextValue === GLOBAL_OPTION ? undefined : (nextValue as T))}
    />
  );
}

function SectionOverrideCard({
  sectionId,
  label,
  supportsTags,
  override,
  onUpdate,
  onReset,
}: {
  sectionId: ResumeSectionId;
  label: string;
  supportsTags: boolean;
  override: ResumeSectionAppearanceOverride | undefined;
  onUpdate: (sectionId: ResumeSectionId, patch: Partial<ResumeSectionAppearanceOverride>) => void;
  onReset: (sectionId: ResumeSectionId) => void;
}) {
  const hasOverride = Boolean(override);

  return (
    <article className="c-card c-card--soft pg-resume-editor-settings__override-card">
      <header className="pg-resume-editor__section-header">
        <div className="o-stack">
          <strong>{label}</strong>
          <span className="p-resume-hero__meta">
            {hasOverride ? "Section override active." : "Using global icon and tag settings."}
          </span>
        </div>
        <button type="button" className="c-button c-button--secondary" onClick={() => onReset(sectionId)}>
          Reset
        </button>
      </header>

      <OverrideOptionField
        label="Icon Provider"
        value={override?.iconProvider}
        options={resumeIconProviderOptions}
        onSelect={(value) => onUpdate(sectionId, { iconProvider: value })}
      />

      {supportsTags ? (
        <>
          <OverrideOptionField
            label="Tag Display"
            value={override?.tagDisplayMode}
            options={resumeTagDisplayModeOptions}
            onSelect={(value) => onUpdate(sectionId, { tagDisplayMode: value })}
          />
          <OverrideOptionField
            label="Tag Icon Provider"
            value={override?.tagIconProvider}
            options={resumeTagIconProviderOptions}
            onSelect={(value) => onUpdate(sectionId, { tagIconProvider: value })}
          />
        </>
      ) : (
        <p className="p-resume-hero__meta">This section only uses heading icons in the current renderer.</p>
      )}
    </article>
  );
}

export default function ResumeEditorSettingsPanel({
  design,
  onUpdateDesign,
  onUpdateSectionAppearance,
  onResetSectionAppearance,
  onResetDesign,
  onOpenAppSettings,
}: {
  design: ResumeDesignSettings;
  onUpdateDesign: <K extends keyof ResumeDesignSettings>(key: K, value: ResumeDesignSettings[K]) => void;
  onUpdateSectionAppearance: (sectionId: ResumeSectionId, patch: Partial<ResumeSectionAppearanceOverride>) => void;
  onResetSectionAppearance: (sectionId: ResumeSectionId) => void;
  onResetDesign: () => void;
  onOpenAppSettings: () => void;
}) {
  return (
    <div className="pg-resume-editor-settings">
      <section id="editor-look-layout" className="c-card pg-resume-editor__panel pg-resume-editor-settings__section">
        <header className="pg-resume-editor-settings__section-header">
          <p className="pg-resume-index__eyebrow">Layout</p>
          <h3 className="pg-resume-editor-settings__title">Resume Layout</h3>
          <p className="p-resume-hero__meta">
            Choose a resume-specific theme and adjust saved spacing and content width for this resume.
          </p>
        </header>
        <OptionField
          label="Resume Theme"
          value={design.themeId}
          options={resumeThemeOptions}
          onSelect={(value) => onUpdateDesign("themeId", value)}
        />
        <OptionField
          label="Content Width"
          value={design.contentWidth}
          options={resumeContentWidthOptions}
          onSelect={(value) => onUpdateDesign("contentWidth", value)}
        />
        <OptionField
          label="Section Spacing"
          value={design.sectionSpacing}
          options={resumeSectionSpacingOptions}
          onSelect={(value) => onUpdateDesign("sectionSpacing", value)}
        />
      </section>

      <section id="editor-look-components" className="c-card pg-resume-editor__panel pg-resume-editor-settings__section">
        <header className="pg-resume-editor-settings__section-header">
          <p className="pg-resume-index__eyebrow">Components</p>
          <h3 className="pg-resume-editor-settings__title">Component Styling</h3>
          <p className="p-resume-hero__meta">
            Refine cards, avatar treatment, and structural tags without leaving the editor.
          </p>
        </header>
        <OptionField
          label="Card Padding"
          value={design.cardPadding}
          options={resumeCardPaddingOptions}
          onSelect={(value) => onUpdateDesign("cardPadding", value)}
        />
        <OptionField
          label="Card Radius"
          value={design.cardRadius}
          options={resumeCardRadiusOptions}
          onSelect={(value) => onUpdateDesign("cardRadius", value)}
        />
        <OptionField
          label="Avatar Size"
          value={design.avatarSize}
          options={resumeAvatarSizeOptions}
          onSelect={(value) => onUpdateDesign("avatarSize", value)}
        />
        <OptionField
          label="Avatar Shape"
          value={design.avatarShape}
          options={resumeAvatarShapeOptions}
          onSelect={(value) => onUpdateDesign("avatarShape", value)}
        />
        <OptionField
          label="Tag Shape"
          value={design.tagShape}
          options={resumeTagShapeOptions}
          onSelect={(value) => onUpdateDesign("tagShape", value)}
        />
        <OptionField
          label="Tag Density"
          value={design.tagDensity}
          options={resumeTagDensityOptions}
          onSelect={(value) => onUpdateDesign("tagDensity", value)}
        />
      </section>

      <section id="editor-look-icons" className="c-card pg-resume-editor__panel pg-resume-editor-settings__section">
        <header className="pg-resume-editor-settings__section-header">
          <p className="pg-resume-index__eyebrow">Icons</p>
          <h3 className="pg-resume-editor-settings__title">Icon Provider</h3>
          <p className="p-resume-hero__meta">
            Switch between the current local assets and curated third-party icon styles across the resume.
          </p>
        </header>
        <OptionField
          label="Global Icon Provider"
          value={design.iconProvider}
          options={resumeIconProviderOptions}
          onSelect={(value) => onUpdateDesign("iconProvider", value)}
        />
      </section>

      <section id="editor-look-tags" className="c-card pg-resume-editor__panel pg-resume-editor-settings__section">
        <header className="pg-resume-editor-settings__section-header">
          <p className="pg-resume-index__eyebrow">Tags</p>
          <h3 className="pg-resume-editor-settings__title">Tag Presentation</h3>
          <p className="p-resume-hero__meta">
            Control whether tags render as text only, icons only, or icon-plus-label chips.
          </p>
        </header>
        <OptionField
          label="Tag Display"
          value={design.tagDisplayMode}
          options={resumeTagDisplayModeOptions}
          onSelect={(value) => onUpdateDesign("tagDisplayMode", value)}
        />
        <OptionField
          label="Tag Icon Provider"
          value={design.tagIconProvider}
          options={resumeTagIconProviderOptions}
          onSelect={(value) => onUpdateDesign("tagIconProvider", value)}
        />
      </section>

      <section id="editor-look-section-overrides" className="c-card pg-resume-editor__panel pg-resume-editor-settings__section">
        <header className="pg-resume-editor-settings__section-header">
          <p className="pg-resume-index__eyebrow">Section Overrides</p>
          <h3 className="pg-resume-editor-settings__title">Section-Level Icon And Tag Settings</h3>
          <p className="p-resume-hero__meta">
            Override global appearance only where a section needs a different icon provider or tag presentation.
          </p>
        </header>
        <div className="pg-resume-editor-settings__override-list">
          {resumeAppearanceOverrideSections.map((section) => (
            <SectionOverrideCard
              key={section.id}
              sectionId={section.id}
              label={section.label}
              supportsTags={section.supportsTags}
              override={design.sectionAppearanceOverrides[section.id]}
              onUpdate={onUpdateSectionAppearance}
              onReset={onResetSectionAppearance}
            />
          ))}
        </div>
      </section>

      <section id="editor-look-actions" className="c-card pg-resume-editor__panel pg-resume-editor-settings__section">
        <header className="pg-resume-editor-settings__section-header">
          <p className="pg-resume-index__eyebrow">Actions</p>
          <h3 className="pg-resume-editor-settings__title">Appearance Actions</h3>
        </header>
        <div className="pg-resume-editor-settings__actions">
          <p className="p-resume-hero__meta">
            Appearance settings are autosaved with this document and carried into preview, viewer, and print.
          </p>
          <div className="pg-resume-editor-settings__action-buttons">
            <button type="button" className="c-button c-button--secondary" onClick={onResetDesign}>
              Reset Resume Design
            </button>
            <button type="button" className="c-button c-button--primary" onClick={onOpenAppSettings}>
              Open App Settings
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
