import {
  homeHeroPresetOptions,
  homeLayoutPresetOptions,
  homeProjectDisplayOptions,
  homeVisualPresetOptions,
  homeWritingDisplayOptions,
} from "../../app/preferences/config";
import { useAppPreferences } from "../../app/preferences/AppPreferencesProvider";
import type {
  HomeHeroPresetId,
  HomeLayoutPresetId,
  HomeProjectDisplayId,
  HomeVisualPresetId,
  HomeWritingDisplayId,
  PreferenceOption,
} from "../../app/preferences/types";
import { DEFAULT_HOME_CONTACT_LEAD } from "./homeContent";

function EditSelect<T extends string>({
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
    <label className="p-home-editor__field">
      <span>{label}</span>
      <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value as T)}>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function HomeEditControls({
  defaultIntroduction,
  defaultTagline,
}: {
  defaultIntroduction: string;
  defaultTagline: string;
}) {
  const {
    home,
    resetHomeContentPreferences,
    setHomeContentPreference,
    setHomePreference,
  } = useAppPreferences();

  return (
    <aside className="c-card p-home-editor" aria-label="Homepage editing controls">
      <div className="p-home-editor__header">
        <div>
          <span className="p-home-section__eyebrow">Edit mode</span>
          <h2>Homepage controls</h2>
        </div>
        <button type="button" className="c-button c-button--ghost" onClick={resetHomeContentPreferences}>
          Reset copy
        </button>
      </div>
      <div className="p-home-editor__grid">
        <label className="p-home-editor__field">
          <span>Tagline</span>
          <input
            value={home.content.tagline}
            placeholder={defaultTagline}
            onChange={(event) => setHomeContentPreference("tagline", event.target.value)}
          />
        </label>
        <label className="p-home-editor__field p-home-editor__field--wide">
          <span>Introduction</span>
          <textarea
            value={home.content.introduction}
            placeholder={defaultIntroduction}
            rows={3}
            onChange={(event) => setHomeContentPreference("introduction", event.target.value)}
          />
        </label>
        <label className="p-home-editor__field p-home-editor__field--wide">
          <span>Contact lead</span>
          <textarea
            value={home.content.contactLead}
            placeholder={DEFAULT_HOME_CONTACT_LEAD}
            rows={3}
            onChange={(event) => setHomeContentPreference("contactLead", event.target.value)}
          />
        </label>
        <EditSelect<HomeLayoutPresetId>
          label="Layout"
          options={homeLayoutPresetOptions}
          value={home.layoutPresetId}
          onChange={(value) => setHomePreference("layoutPresetId", value)}
        />
        <EditSelect<HomeHeroPresetId>
          label="Hero"
          options={homeHeroPresetOptions}
          value={home.heroPresetId}
          onChange={(value) => setHomePreference("heroPresetId", value)}
        />
        <EditSelect<HomeVisualPresetId>
          label="Visual"
          options={homeVisualPresetOptions}
          value={home.visualPresetId}
          onChange={(value) => setHomePreference("visualPresetId", value)}
        />
        <EditSelect<HomeProjectDisplayId>
          label="Projects"
          options={homeProjectDisplayOptions}
          value={home.projectDisplayId}
          onChange={(value) => setHomePreference("projectDisplayId", value)}
        />
        <EditSelect<HomeWritingDisplayId>
          label="Writing"
          options={homeWritingDisplayOptions}
          value={home.writingDisplayId}
          onChange={(value) => setHomePreference("writingDisplayId", value)}
        />
      </div>
    </aside>
  );
}
