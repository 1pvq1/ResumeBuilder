import { siteProfile } from "../../content/site";
import {
  homeHeroPresetOptions,
  homeLayoutPresetOptions,
  homeProjectDisplayOptions,
  homeVisualPresetOptions,
  homeWritingDisplayOptions,
} from "./config";
import { DEFAULT_HOME_CONTACT_LEAD } from "../../features/home/homeContent";
import { useAppPreferences } from "./AppPreferencesProvider";
import { PlatformIdentityControls } from "./PlatformIdentityControls";
import type {
  HomeHeroPresetId,
  HomeLayoutPresetId,
  HomeProjectDisplayId,
  HomeVisualPresetId,
  HomeWritingDisplayId,
  PreferenceOption,
} from "./types";

function HomeSelect<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Array<PreferenceOption<T>>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <article className="pg-platform-shell__variant-row pg-platform-shell__system-control-row">
      <div className="pg-platform-shell__variant-meta">
        <div>
          <h4 className="pg-platform-shell__variant-title">{label}</h4>
          <p className="pg-platform-shell__variant-description">Choose a curated homepage display preset.</p>
        </div>
        <select
          className="pg-platform-shell__theme-select"
          aria-label={label}
          value={value}
          onChange={(event) => onChange(event.target.value as T)}
        >
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}

function HomeContentField({
  label,
  value,
  fallback,
  onChange,
  disabled = false,
  multiline = false,
}: {
  label: string;
  value: string;
  fallback: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  multiline?: boolean;
}) {
  return (
    <label className="pg-platform-shell__preferences-field">
      <span className="pg-platform-shell__field-label">{label}</span>
      {multiline ? (
        <textarea
          className="pg-platform-shell__home-textarea"
          value={value}
          placeholder={fallback}
          rows={4}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          className="pg-platform-shell__home-input"
          value={value}
          placeholder={fallback}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </label>
  );
}

function HomeLayoutPreview({
  heroPresetId,
  layoutPresetId,
  projectDisplayId,
  visualPresetId,
  writingDisplayId,
}: {
  heroPresetId: HomeHeroPresetId;
  layoutPresetId: HomeLayoutPresetId;
  projectDisplayId: HomeProjectDisplayId;
  visualPresetId: HomeVisualPresetId;
  writingDisplayId: HomeWritingDisplayId;
}) {
  return (
    <div
      className="pg-platform-shell__home-layout-preview"
      data-home-layout={layoutPresetId}
      data-home-hero={heroPresetId}
      data-home-visual={visualPresetId}
      data-home-projects={projectDisplayId}
      data-home-writing={writingDisplayId}
      aria-label="Homepage layout preview"
    >
      <span className="pg-platform-shell__home-preview-hero" aria-hidden="true">
        <span className="pg-platform-shell__home-preview-identity" />
        <span className="pg-platform-shell__home-preview-copy" />
        <span className="pg-platform-shell__home-preview-visual" />
      </span>
      <span className="pg-platform-shell__home-preview-projects" aria-hidden="true">
        <span />
        <span />
      </span>
      <span className="pg-platform-shell__home-preview-matrix" aria-hidden="true">
        <span />
        <span />
      </span>
    </div>
  );
}

export function HomeSettingsControls() {
  const {
    appMode,
    home,
    isEditModeAvailable,
    resetHomeContentPreferences,
    setHomeContentPreference,
    setHomePreference,
  } = useAppPreferences();
  const canEditContent = isEditModeAvailable && appMode === "edit";

  return (
    <div className="pg-platform-shell__home-settings">
      <section className="pg-platform-shell__variant-group">
        <header className="pg-platform-shell__settings-subsection">
          <h5 className="pg-platform-shell__variant-group-title">Identity</h5>
          <p className="pg-platform-shell__settings-helper">
            Choose how the platform presents your public display name before publishing real identity data.
          </p>
        </header>
        <PlatformIdentityControls variant="settings" />
      </section>

      <section className="pg-platform-shell__variant-group">
        <header className="pg-platform-shell__settings-subsection">
          <h5 className="pg-platform-shell__variant-group-title">Homepage Layout</h5>
          <p className="pg-platform-shell__settings-helper">Select presets for the homepage structure and display density.</p>
        </header>
        <div className="pg-platform-shell__system-layout">
          <div className="pg-platform-shell__system-controls">
            <HomeSelect<HomeLayoutPresetId>
              label="Layout preset"
              options={homeLayoutPresetOptions}
              value={home.layoutPresetId}
              onChange={(value) => setHomePreference("layoutPresetId", value)}
            />
            <HomeSelect<HomeHeroPresetId>
              label="Hero composition"
              options={homeHeroPresetOptions}
              value={home.heroPresetId}
              onChange={(value) => setHomePreference("heroPresetId", value)}
            />
            <HomeSelect<HomeVisualPresetId>
              label="Hero visual"
              options={homeVisualPresetOptions}
              value={home.visualPresetId}
              onChange={(value) => setHomePreference("visualPresetId", value)}
            />
            <HomeSelect<HomeProjectDisplayId>
              label="Project display"
              options={homeProjectDisplayOptions}
              value={home.projectDisplayId}
              onChange={(value) => setHomePreference("projectDisplayId", value)}
            />
            <HomeSelect<HomeWritingDisplayId>
              label="Writing display"
              options={homeWritingDisplayOptions}
              value={home.writingDisplayId}
              onChange={(value) => setHomePreference("writingDisplayId", value)}
            />
          </div>
          <HomeLayoutPreview
            heroPresetId={home.heroPresetId}
            layoutPresetId={home.layoutPresetId}
            projectDisplayId={home.projectDisplayId}
            visualPresetId={home.visualPresetId}
            writingDisplayId={home.writingDisplayId}
          />
        </div>
      </section>

      <section className="pg-platform-shell__variant-group">
        <header className="pg-platform-shell__settings-subsection">
          <h5 className="pg-platform-shell__variant-group-title">Homepage Content</h5>
          <p className="pg-platform-shell__settings-helper">
            {canEditContent ? "Edit homepage copy shared by browsers using this local server." : "Switch to Edit mode to change homepage copy."}
          </p>
        </header>
        <div className="pg-platform-shell__home-content-grid" data-disabled={!canEditContent} aria-disabled={!canEditContent}>
          <HomeContentField
            label="Tagline"
            value={home.content.tagline}
            fallback={siteProfile.tagline}
            disabled={!canEditContent}
            onChange={(value) => setHomeContentPreference("tagline", value)}
          />
          <HomeContentField
            label="Introduction"
            value={home.content.introduction}
            fallback={siteProfile.introduction}
            disabled={!canEditContent}
            multiline
            onChange={(value) => setHomeContentPreference("introduction", value)}
          />
          <HomeContentField
            label="Contact lead"
            value={home.content.contactLead}
            fallback={DEFAULT_HOME_CONTACT_LEAD}
            disabled={!canEditContent}
            multiline
            onChange={(value) => setHomeContentPreference("contactLead", value)}
          />
          <button type="button" className="c-button c-button--secondary" disabled={!canEditContent} onClick={resetHomeContentPreferences}>
            Reset homepage copy
          </button>
        </div>
      </section>
    </div>
  );
}
