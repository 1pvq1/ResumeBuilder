import type { ResumeDesignSettings } from "../../../../content/types";
import { classNames } from "../../../../shared/lib/classNames";
import {
  resumeAvatarShapeOptions,
  resumeAvatarSizeOptions,
  resumeCardPaddingOptions,
  resumeCardRadiusOptions,
  resumeContentWidthOptions,
  resumeSectionSpacingOptions,
  resumeTagDensityOptions,
  resumeTagShapeOptions,
  resumeThemeOptions,
} from "../../resumeDesign";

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

export default function ResumeEditorSettingsPanel({
  design,
  onUpdateDesign,
  onResetDesign,
  onOpenAppSettings,
}: {
  design: ResumeDesignSettings;
  onUpdateDesign: <K extends keyof ResumeDesignSettings>(key: K, value: ResumeDesignSettings[K]) => void;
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
            Refine cards, avatar treatment, and tag presentation without leaving the editor.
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
