import { useBlogContentSource } from "../BlogContentSourceProvider";
import { useAppPreferences } from "./AppPreferencesProvider";

export function BlogContentControls() {
  const { appMode, blogContentManifestPath, isEditModeAvailable, setBlogContentManifestPath } = useAppPreferences();
  const { error, reload, state } = useBlogContentSource();
  const canConfigure = isEditModeAvailable && appMode === "edit";
  const statusText = !canConfigure
    ? "Switch to Edit mode to configure the Blog content source."
    : state === "ready"
      ? "Official content loaded."
      : state === "loading"
        ? "Loading official content…"
      : state === "idle"
        ? "No official source configured."
        : error ?? "Content source failed.";

  return (
    <div className="pg-platform-shell__mode-settings" data-disabled={!canConfigure} aria-disabled={!canConfigure}>
      <label className="pg-platform-shell__preferences-field">
        <span className="pg-platform-shell__field-label">Manifest path</span>
        <input
          className="pg-platform-shell__theme-select"
          value={blogContentManifestPath}
          placeholder="/blog-content/manifest.json"
          disabled={!canConfigure}
          onChange={(event) => setBlogContentManifestPath(event.target.value)}
        />
      </label>
      <div className="pg-platform-shell__preview-row">
        <button type="button" className="c-button c-button--secondary" disabled={!canConfigure || state === "loading"} onClick={() => void reload()}>
          {state === "loading" ? "Loading…" : "Reload content"}
        </button>
        <span className="pg-platform-shell__settings-helper">{statusText}</span>
      </div>
      <p className="pg-platform-shell__settings-helper">The manifest must be app-served or CORS-enabled and list Markdown paths with YAML frontmatter.</p>
    </div>
  );
}
