import { useState } from "react";
import {
  homeHeroPresetOptions,
  homeLayoutPresetOptions,
  homeProjectDisplayOptions,
  homeVisualPresetOptions,
  homeWritingDisplayOptions,
} from "../../app/preferences/config";
import { useAppPreferences } from "../../app/preferences/AppPreferencesProvider";
import { PlatformIdentityControls } from "../../app/preferences/PlatformIdentityControls";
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
      <span className="p-home-editor__label">{label}</span>
      <select className="p-home-editor__input" aria-label={label} value={value} onChange={(event) => onChange(event.target.value as T)}>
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
  const [activeTab, setActiveTab] = useState<"identity" | "copy" | "layout">("identity");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const {
    home,
    resetHomeContentPreferences,
    setHomeContentPreference,
    setHomePreference,
  } = useAppPreferences();

  return (
    <aside
      className={`c-card p-home-editor ${isCollapsed ? "p-home-editor--collapsed" : ""}`}
      aria-label="Homepage editing controls"
    >
      <div className="p-home-editor__header">
        <div>
          <span className="p-home-section__eyebrow">Edit mode</span>
          <h2>Home editor</h2>
          <p className="p-home-editor__helper">Fixed overlay for live homepage preview and identity tuning.</p>
        </div>
        <div className="p-home-editor__header-actions">
          <button type="button" className="c-button c-button--ghost" onClick={resetHomeContentPreferences}>
            Reset copy
          </button>
          <button type="button" className="c-button c-button--secondary" onClick={() => setIsCollapsed((current) => !current)}>
            {isCollapsed ? "Expand" : "Collapse"}
          </button>
        </div>
      </div>

      <div className="p-home-editor__tabs" role="tablist" aria-label="Homepage editor sections">
        {(["identity", "copy", "layout"] as const).map((tabId) => (
          <button
            key={tabId}
            type="button"
            role="tab"
            aria-selected={activeTab === tabId}
            className={`c-button ${activeTab === tabId ? "c-button--primary" : "c-button--ghost"} p-home-editor__tab`}
            onClick={() => {
              setIsCollapsed(false);
              setActiveTab(tabId);
            }}
          >
            {tabId === "identity" ? "Identity" : tabId === "copy" ? "Copy" : "Layout"}
          </button>
        ))}
      </div>

      {!isCollapsed ? (
        <div className="p-home-editor__body">
          {activeTab === "identity" ? <PlatformIdentityControls variant="floating" /> : null}

          {activeTab === "copy" ? (
            <div className="p-home-editor__section-stack">
              <div className="p-home-editor__field-grid">
                <label className="p-home-editor__field">
                  <span className="p-home-editor__label">Tagline</span>
                  <input
                    className="p-home-editor__input"
                    value={home.content.tagline}
                    placeholder={defaultTagline}
                    onChange={(event) => setHomeContentPreference("tagline", event.target.value)}
                  />
                </label>
                <label className="p-home-editor__field p-home-editor__field--wide">
                  <span className="p-home-editor__label">Introduction</span>
                  <textarea
                    className="p-home-editor__input p-home-editor__textarea"
                    value={home.content.introduction}
                    placeholder={defaultIntroduction}
                    rows={4}
                    onChange={(event) => setHomeContentPreference("introduction", event.target.value)}
                  />
                </label>
                <label className="p-home-editor__field p-home-editor__field--wide">
                  <span className="p-home-editor__label">Contact lead</span>
                  <textarea
                    className="p-home-editor__input p-home-editor__textarea"
                    value={home.content.contactLead}
                    placeholder={DEFAULT_HOME_CONTACT_LEAD}
                    rows={4}
                    onChange={(event) => setHomeContentPreference("contactLead", event.target.value)}
                  />
                </label>
              </div>
            </div>
          ) : null}

          {activeTab === "layout" ? (
            <div className="p-home-editor__section-stack">
              <div className="p-home-editor__field-grid">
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
            </div>
          ) : null}
        </div>
      ) : null}
    </aside>
  );
}
