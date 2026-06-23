import { useBlogContentSource } from "../BlogContentSourceProvider";
import { useAppPreferences } from "./AppPreferencesProvider";

export function BlogContentControls() {
  const { appMode, blogContentManifestPath, isEditModeAvailable, setBlogContentManifestPath } = useAppPreferences();
  const { error, reload, state } = useBlogContentSource();
  const canConfigure = isEditModeAvailable && appMode === "edit";

  if (!canConfigure) {
    return <p className="pg-platform-shell__settings-helper">Blog content source configuration is available in development Edit Mode.</p>;
  }

  return (
    <div className="pg-platform-shell__mode-settings">
      <label className="pg-platform-shell__preferences-field">
        <span className="pg-platform-shell__field-label">Manifest path</span>
        <input
          className="pg-platform-shell__theme-select"
          value={blogContentManifestPath}
          placeholder="/blog-content/manifest.json"
          onChange={(event) => setBlogContentManifestPath(event.target.value)}
        />
      </label>
      <div className="pg-platform-shell__preview-row">
        <button type="button" className="c-button c-button--secondary" disabled={state === "loading"} onClick={() => void reload()}>
          {state === "loading" ? "Loading…" : "Reload content"}
        </button>
        <span className="pg-platform-shell__settings-helper">{state === "ready" ? "Official content loaded." : state === "idle" ? "No official source configured." : error ?? "Content source failed."}</span>
      </div>
      <p className="pg-platform-shell__settings-helper">The manifest must be app-served or CORS-enabled and list Markdown paths with YAML frontmatter.</p>
    </div>
  );
}
