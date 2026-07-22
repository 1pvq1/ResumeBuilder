import CyberpunkGlyph, { type CyberpunkGlyphName } from "../../shared/ui/CyberpunkGlyph";
import { useAppPreferences } from "../preferences/AppPreferencesProvider";
import { getThemeScopeProps } from "../preferences/themeScope";

function UtilityButton({
  description,
  disabled,
  icon,
  label,
  onClick,
  tone = "secondary",
}: {
  description: string;
  disabled?: boolean;
  icon: CyberpunkGlyphName;
  label: string;
  onClick: () => void;
  tone?: "primary" | "secondary";
}) {
  return (
    <button
      type="button"
      aria-label={description}
      className={`c-button c-button--${tone} pg-platform-shell__utility-button`}
      data-tooltip={description}
      disabled={disabled}
      onClick={onClick}
    >
      <CyberpunkGlyph name={icon} className="pg-platform-shell__utility-icon" />
      <span className="pg-platform-shell__utility-label">{label}</span>
    </button>
  );
}

export function PlatformUtilityDock() {
  const {
    appMode,
    isEditModeAvailable,
    openSettingsPanel,
    setAppMode,
    utilityButtonDisplay,
    ...preferences
  } = useAppPreferences();
  const modeDescription = appMode === "edit" ? "Switch to view mode" : "Switch to edit mode";

  return (
    <div
      className="theme-scope pg-platform-shell__utility-area u-hide-print"
      data-utility-display={utilityButtonDisplay}
      {...getThemeScopeProps({ ...preferences, appMode, utilityButtonDisplay })}
    >
      {appMode === "edit" ? (
        <div className="pg-platform-shell__mode-status" role="status">
          Edit Mode
        </div>
      ) : null}

      <div className="pg-platform-shell__utility-rail pg-platform-shell__utility-rail--persistent">
        <UtilityButton
          description="Open appearance settings"
          icon="target"
          label="More"
          onClick={() => openSettingsPanel("appearance")}
          tone="primary"
        />
        <UtilityButton
          description="Open settings"
          icon="settings"
          label="Settings"
          onClick={() => openSettingsPanel("appearance")}
        />
        <UtilityButton
          description={isEditModeAvailable ? modeDescription : "Edit mode unavailable"}
          disabled={!isEditModeAvailable}
          icon={appMode === "edit" ? "user" : "code"}
          label={appMode === "edit" ? "View" : "Edit"}
          onClick={() => setAppMode(appMode === "edit" ? "view" : "edit")}
        />
      </div>
    </div>
  );
}
