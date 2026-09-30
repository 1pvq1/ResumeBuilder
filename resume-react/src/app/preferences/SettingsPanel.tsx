import { lazy, Suspense, useEffect } from "react";
import { createPortal } from "react-dom";
import { useAppPreferences } from "./AppPreferencesProvider";
import { AppearanceControls, AppModeControls } from "./PreferenceControls";
import { HomeSettingsControls } from "./HomeSettingsControls";
import { settingsSections } from "./config";
import { getThemeScopeProps } from "./themeScope";
import { MotionPresetControls } from "./SystemPreferenceControls";
import { TimelineMotionControls } from "./TimelinePreferenceControls";
import { SharedStorageSettings } from "./SharedStorageSettings";

const ContentSourcesSettings = lazy(() =>
  import("./ContentSourcesSettings").then((module) => ({ default: module.ContentSourcesSettings })),
);

export function SettingsPanel() {
  const {
    activeSettingsSection,
    closeSettingsPanel,
    isSettingsPanelOpen,
    setActiveSettingsSection,
    ...preferences
  } = useAppPreferences();

  useEffect(() => {
    if (!isSettingsPanelOpen) {
      return undefined;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSettingsPanel();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeSettingsPanel, isSettingsPanelOpen]);

  if (!isSettingsPanelOpen) {
    return null;
  }

  const activeSection = settingsSections.find((section) => section.id === activeSettingsSection) ?? settingsSections[0];

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className="theme-scope pg-platform-shell__modal-layer"
      {...getThemeScopeProps(preferences)}
    >
      <button
        type="button"
        className="pg-platform-shell__settings-backdrop"
        aria-label="Close settings panel"
        onClick={closeSettingsPanel}
      />
      <aside
        className="pg-platform-shell__settings-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="platform-settings-title"
        aria-describedby="platform-settings-summary"
      >
        <div className="pg-platform-shell__settings-panel-inner">
          <header className="pg-platform-shell__settings-header">
            <div>
              <p className="pg-platform-shell__settings-eyebrow">App preferences</p>
              <h2 className="pg-platform-shell__settings-title" id="platform-settings-title">
                Settings
              </h2>
              <p className="pg-platform-shell__settings-summary" id="platform-settings-summary">
                Global platform controls live here. The header stays available as a shortcut surface.
              </p>
            </div>
            <button type="button" className="c-button c-button--ghost" onClick={closeSettingsPanel}>
              Close
            </button>
          </header>

          <div className="pg-platform-shell__settings-layout">
            <nav className="pg-platform-shell__settings-nav" aria-label="Settings sections">
              {settingsSections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  className={`c-button ${section.id === activeSection.id ? "c-button--primary" : "c-button--secondary"} pg-platform-shell__settings-nav-button`}
                  onClick={() => setActiveSettingsSection(section.id)}
                >
                  {section.title}
                </button>
              ))}
            </nav>

            <section className="pg-platform-shell__settings-section">
              <header className="pg-platform-shell__settings-section-header">
                <p className="pg-platform-shell__settings-eyebrow">Section</p>
                <h3 className="pg-platform-shell__settings-section-title">{activeSection.title}</h3>
                <p className="pg-platform-shell__settings-summary">{activeSection.summary}</p>
              </header>

              {activeSection.id === "mode" ? <AppModeControls idPrefix="settings" /> : null}
              {activeSection.id === "appearance" ? <AppearanceControls idPrefix="settings" surface="panel" /> : null}
              {activeSection.id === "home" ? <HomeSettingsControls /> : null}
              {activeSection.id === "content" ? (
                <Suspense fallback={<p className="pg-platform-shell__settings-helper">Loading content settings...</p>}>
                  <ContentSourcesSettings />
                  <SharedStorageSettings />
                </Suspense>
              ) : null}
              {activeSection.id === "motion" ? (
                <>
                  <MotionPresetControls idPrefix="settings" />
                  <TimelineMotionControls />
                </>
              ) : null}
            </section>
          </div>
        </div>
      </aside>
    </div>,
    document.body,
  );
}
