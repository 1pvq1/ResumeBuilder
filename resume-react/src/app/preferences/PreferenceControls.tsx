import type { ReactNode } from "react";
import type { AppMode, ThemeId } from "../../content/types";
import CyberpunkGlyph from "../../shared/ui/CyberpunkGlyph";
import { useAppPreferences } from "./AppPreferencesProvider";
import { themeOptions } from "./config";
import type { UtilityButtonDisplay } from "./types";
import CyberpunkControls from "./CyberpunkControls";
import { AppearancePresetControls } from "./SystemPreferenceControls";

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="pg-platform-shell__tone-svg" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <path
        d="M12 1.75v3M12 19.25v3M4.75 12h-3M22.25 12h-3M5.64 5.64l2.12 2.12M16.24 16.24l2.12 2.12M18.36 5.64l-2.12 2.12M7.76 16.24l-2.12 2.12"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="pg-platform-shell__tone-svg" aria-hidden="true">
      <path
        d="M15.5 2.75a8.9 8.9 0 1 0 5.75 15.76A9.8 9.8 0 0 1 15.5 2.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

function renderSegmentButton<T extends string>({
  value,
  activeValue,
  label,
  activeLabel,
  onClick,
  icon,
  disabled,
}: {
  value: T;
  activeValue: T;
  label: string;
  activeLabel: string;
  onClick: (value: T) => void;
  icon?: ReactNode;
  disabled?: boolean;
}) {
  const isActive = value === activeValue;

  return (
    <button
      type="button"
      aria-pressed={isActive}
      disabled={disabled}
      className={`c-button pg-platform-shell__mode-option ${isActive ? "pg-platform-shell__mode-option--active c-button--primary" : "c-button--ghost"}`}
      onClick={() => onClick(value)}
      title={activeLabel}
    >
      {icon ? (
        <span className="pg-platform-shell__tone-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {label}
    </button>
  );
}

export function AppearanceControls({ idPrefix, surface }: { idPrefix: string; surface: "header" | "panel" }) {
  const { darkness, mode, setMode, setThemeId, themeId } = useAppPreferences();
  const showFieldLabels = surface === "panel";

  return (
    <div className={`pg-platform-shell__appearance-controls pg-platform-shell__appearance-controls--${surface}`}>
      <div className="pg-platform-shell__preferences-field">
        <label
          className={showFieldLabels ? "pg-platform-shell__field-label" : "u-screen-reader-only"}
          htmlFor={`${idPrefix}-theme`}
        >
          Theme
        </label>
        <select
          id={`${idPrefix}-theme`}
          className="pg-platform-shell__theme-select"
          value={themeId}
          onChange={(event) => setThemeId(event.target.value as ThemeId)}
        >
          {themeOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="pg-platform-shell__preferences-field">
        {showFieldLabels ? <span className="pg-platform-shell__field-label">Color Mode</span> : null}
        <div className="pg-platform-shell__mode-segment" role="group" aria-label="Color mode">
          {renderSegmentButton({
            value: "light",
            activeValue: mode,
            label: "Light",
            activeLabel: "Light mode",
            onClick: setMode,
            icon: <SunIcon />,
          })}
          {renderSegmentButton({
            value: "dark",
            activeValue: mode,
            label: "Dark",
            activeLabel: "Dark mode",
            onClick: setMode,
            icon: <MoonIcon />,
          })}
        </div>
      </div>
      <div className="pg-platform-shell__preferences-field">
        <div className="pg-platform-shell__field-heading">
          <span className={showFieldLabels ? "pg-platform-shell__field-label" : "u-screen-reader-only"}>
            Darkness
          </span>
          {showFieldLabels ? <span className="pg-platform-shell__field-value">{darkness}%</span> : null}
        </div>
        {/* <div className="pg-platform-shell__tone-control" title="Adjust theme darkness">
          <span className="pg-platform-shell__tone-icon" aria-hidden="true" title="Lighter">
            <SunIcon />
          </span>
          <input
            id={`${idPrefix}-darkness`}
            className="pg-platform-shell__tone-slider"
            type="range"
            min="0"
            max="100"
            value={darkness}
            aria-label="Theme darkness"
            onChange={(event) => setDarkness(Number(event.target.value))}
          />
          <span className="pg-platform-shell__tone-icon" aria-hidden="true" title="Darker">
            <MoonIcon />
          </span>
        </div> */}
      </div>

      {surface === "panel" ? <AppearancePresetControls idPrefix={idPrefix} /> : null}
      {surface === "panel" && themeId === "cyberpunk" ? <CyberpunkControls /> : null}
    </div>
  );
}

export function AppModeControls({ idPrefix }: { idPrefix: string }) {
  const { appMode, isEditModeAvailable, setAppMode } = useAppPreferences();

  return (
    <div className="pg-platform-shell__mode-settings">
      <div className="pg-platform-shell__preferences-field">
        <span className="pg-platform-shell__field-label">Application Mode</span>
        <div className="pg-platform-shell__mode-segment" role="group" aria-label="Application mode">
          {renderSegmentButton<AppMode>({
            value: "view",
            activeValue: appMode,
            label: "View",
            activeLabel: "View mode",
            onClick: setAppMode,
          })}
          {renderSegmentButton<AppMode>({
            value: "edit",
            activeValue: appMode,
            label: "Edit",
            activeLabel: isEditModeAvailable ? "Edit mode" : "Edit mode unavailable",
            onClick: setAppMode,
            disabled: !isEditModeAvailable,
          })}
        </div>
      </div>

      <p className="pg-platform-shell__settings-helper" id={`${idPrefix}-mode-helper`}>
        {isEditModeAvailable
          ? "Edit mode is scaffolded globally for development and future live content editing."
          : "Edit mode is reserved for development builds and is not available in public deployments yet."}
      </p>
      <ShellUtilityControls />
    </div>
  );
}

export function ShellUtilityControls() {
  const { setUtilityButtonDisplay, utilityButtonDisplay } = useAppPreferences();

  return (
    <div className="pg-platform-shell__preferences-field">
      <span className="pg-platform-shell__field-label">Utility Buttons</span>
      <div className="pg-platform-shell__mode-segment" role="group" aria-label="Utility button display">
        {renderSegmentButton<UtilityButtonDisplay>({
          value: "icons",
          activeValue: utilityButtonDisplay,
          label: "Icons",
          activeLabel: "Show icon buttons in the lower-left utility rail",
          onClick: setUtilityButtonDisplay,
          icon: <CyberpunkGlyph name="target" className="pg-platform-shell__segment-glyph" />,
        })}
        {renderSegmentButton<UtilityButtonDisplay>({
          value: "labels",
          activeValue: utilityButtonDisplay,
          label: "Labels",
          activeLabel: "Show icon and text labels in the lower-left utility rail",
          onClick: setUtilityButtonDisplay,
          icon: <CyberpunkGlyph name="info" className="pg-platform-shell__segment-glyph" />,
        })}
      </div>
    </div>
  );
}
