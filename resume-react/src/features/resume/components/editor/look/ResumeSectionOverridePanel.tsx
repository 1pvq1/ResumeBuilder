import type {
  ResumeDesignSettings,
  ResumeSectionAppearanceOverride,
  ResumeSectionId,
} from "../../../../../content/types";
import { classNames } from "../../../../../shared/lib/classNames";
import { resumeAppearanceOverrideSections } from "../../../config";
import {
  resumeIconProviderOptions,
  resumeTagDisplayModeOptions,
  resumeTagIconProviderOptions,
} from "../../../resumeDesign";
import AppearanceChoiceField from "./AppearanceChoiceField";
import type { AppearanceChoicePreview } from "./AppearanceChoiceField";

const globalOption = "__global__";

function OverrideChoiceField<T extends string>({
  label,
  value,
  options,
  onSelect,
  preview,
}: {
  label: string;
  value: T | undefined;
  options: Array<{ id: T; label: string }>;
  onSelect: (value: T | undefined) => void;
  preview?: AppearanceChoicePreview;
}) {
  return (
    <AppearanceChoiceField
      label={label}
      value={value ?? globalOption}
      options={[{ id: globalOption, label: "Use Global" }, ...options]}
      preview={preview}
      onSelect={(nextValue) => onSelect(nextValue === globalOption ? undefined : (nextValue as T))}
    />
  );
}

export default function ResumeSectionOverridePanel({
  design,
  activeSectionId,
  onSelectSection,
  onUpdateSectionAppearance,
  onResetSectionAppearance,
}: {
  design: ResumeDesignSettings;
  activeSectionId: ResumeSectionId;
  onSelectSection: (sectionId: ResumeSectionId) => void;
  onUpdateSectionAppearance: (sectionId: ResumeSectionId, patch: Partial<ResumeSectionAppearanceOverride>) => void;
  onResetSectionAppearance: (sectionId: ResumeSectionId) => void;
}) {
  const section = resumeAppearanceOverrideSections.find((item) => item.id === activeSectionId) ?? resumeAppearanceOverrideSections[0];
  const override = design.sectionAppearanceOverrides[section.id];
  const hasOverride = Boolean(override);

  return (
    <div id="resume-look-overrides-panel" role="tabpanel" aria-labelledby="resume-look-tab-section-overrides" className="pg-resume-look-overrides">
      <section id="editor-look-section-overrides" data-look-navigation-id="editor-look-section-overrides" className="c-card pg-resume-look-panel pg-resume-look-panel--wide">
        <header className="pg-resume-look-panel__header">
          <span>Section Overrides</span>
          <p>Start from global settings, then selectively change icon and tag treatment for one section.</p>
        </header>

        <div className="pg-resume-look-overrides__sections" role="tablist" aria-label="Resume sections">
          {resumeAppearanceOverrideSections.map((item) => (
            <button
              key={item.id}
              id={`resume-look-section-${item.id}`}
              type="button"
              role="tab"
              aria-selected={item.id === section.id}
              aria-controls="resume-look-section-override-controls"
              className={classNames("c-button", item.id === section.id ? "c-button--primary" : "c-button--secondary", "pg-resume-look-overrides__section-button")}
              onClick={() => onSelectSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div id="resume-look-section-override-controls" role="tabpanel" aria-labelledby={`resume-look-section-${section.id}`} className="pg-resume-look-overrides__controls">
          <header className="pg-resume-look-overrides__header">
            <div>
              <h3>{section.label}</h3>
              <p>{hasOverride ? "Custom appearance settings are active for this section." : "This section inherits the global appearance settings."}</p>
            </div>
            <button
              type="button"
              className="c-button c-button--secondary"
              disabled={!hasOverride}
              onClick={() => onResetSectionAppearance(section.id)}
            >
              Reset Section
            </button>
          </header>
          <OverrideChoiceField label="Heading Icon Provider" value={override?.iconProvider} options={resumeIconProviderOptions} preview="icon" onSelect={(value) => onUpdateSectionAppearance(section.id, { iconProvider: value })} />
          {section.supportsTags ? (
            <>
              <OverrideChoiceField label="Tag Display" value={override?.tagDisplayMode} options={resumeTagDisplayModeOptions} preview="tag-display" onSelect={(value) => onUpdateSectionAppearance(section.id, { tagDisplayMode: value })} />
              <OverrideChoiceField label="Tag Icon Provider" value={override?.tagIconProvider} options={resumeTagIconProviderOptions} preview="icon" onSelect={(value) => onUpdateSectionAppearance(section.id, { tagIconProvider: value })} />
            </>
          ) : <p className="p-resume-hero__meta">This section currently supports heading-icon overrides only.</p>}
        </div>
      </section>
    </div>
  );
}
