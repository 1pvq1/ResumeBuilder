import { Link } from "react-router-dom";
import { useBlogContentSource } from "../BlogContentSourceProvider";
import { usePortfolioContentSource } from "../PortfolioContentSourceProvider";
import { useShowcaseContentSource } from "../ShowcaseContentSourceProvider";
import { templateProjects } from "../../content/portfolio";
import { templateShowcaseCollections, templateShowcaseStories } from "../../content/showcase";
import { useAppPreferences } from "./AppPreferencesProvider";

function getStatusText(state: "idle" | "loading" | "ready" | "error", error: string | null, idleText: string) {
  if (state === "ready") {
    return "Official content loaded.";
  }
  if (state === "loading") {
    return "Loading official content…";
  }
  if (state === "idle") {
    return idleText;
  }
  return error ?? "Official source failed.";
}

function TemplateReferenceBlock({
  description,
  items,
  previewLinks = [],
}: {
  description: string;
  items: ReadonlyArray<{ label: string; value: number }>;
  previewLinks?: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <section className="pg-platform-shell__settings-subsection">
      <div className="pg-platform-shell__preview-card">
        <span className="pg-platform-shell__preview-eyebrow">Template Reference</span>
        <p className="pg-platform-shell__variant-description">{description}</p>
      </div>
      <div className="pg-platform-shell__content-source-stats">
        {items.map((item) => (
          <div key={item.label} className="pg-platform-shell__content-source-stat">
            <strong>{item.value}</strong>
            <span className="pg-platform-shell__settings-helper">{item.label}</span>
          </div>
        ))}
      </div>
      <p className="pg-platform-shell__settings-helper">
        Bundled template content is internal reference only and is not part of official public output.
      </p>
      {previewLinks.length > 0 ? (
        <div className="pg-platform-shell__content-source-links">
          {previewLinks.map((link) => (
            <Link key={link.href} to={link.href} className="c-button c-button--secondary">
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </section>
  );
}

function OfficialSourceBlock({
  description,
  manifestPath,
  manifestUrl,
  state,
  error,
  placeholder,
  disabled = false,
  disabledStatusText,
  idleText,
  note,
  onChange,
  onReload,
}: {
  description: string;
  manifestPath: string;
  manifestUrl: string | null;
  state: "idle" | "loading" | "ready" | "error";
  error: string | null;
  placeholder: string;
  disabled?: boolean;
  disabledStatusText?: string;
  idleText: string;
  note: string;
  onChange: (value: string) => void;
  onReload: () => Promise<void>;
}) {
  return (
    <section className="pg-platform-shell__settings-subsection">
      <div className="pg-platform-shell__preview-card">
        <span className="pg-platform-shell__preview-eyebrow">Official External Source</span>
        <p className="pg-platform-shell__variant-description">{description}</p>
      </div>
      <label className="pg-platform-shell__preferences-field">
        <span className="pg-platform-shell__field-label">Manifest path</span>
        <input
          className="pg-platform-shell__theme-select"
          value={manifestPath}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
      <div className="pg-platform-shell__preview-row">
        <button type="button" className="c-button c-button--secondary" disabled={disabled || state === "loading"} onClick={() => void onReload()}>
          {state === "loading" ? "Loading…" : "Reload content"}
        </button>
        <span className="pg-platform-shell__settings-helper">
          {disabled && disabledStatusText ? disabledStatusText : getStatusText(state, error, idleText)}
        </span>
      </div>
      {manifestUrl ? <p className="pg-platform-shell__settings-helper">Resolved manifest: {manifestUrl}</p> : null}
      <p className="pg-platform-shell__settings-helper">{note}</p>
    </section>
  );
}

export function ContentSourcesControls() {
  const {
    appMode,
    blogContentManifestPath,
    isEditModeAvailable,
    portfolioContentManifestPath,
    setBlogContentManifestPath,
    setPortfolioContentManifestPath,
    setShowcaseContentManifestPath,
    showcaseContentManifestPath,
  } = useAppPreferences();
  const canConfigure = isEditModeAvailable && appMode === "edit";
  const modeDisabledText = "Switch to Edit mode to configure official content sources.";
  const blog = useBlogContentSource();
  const portfolio = usePortfolioContentSource();
  const showcase = useShowcaseContentSource();

  return (
    <div className="pg-platform-shell__mode-settings" data-disabled={!canConfigure} aria-disabled={!canConfigure}>
      <section className="pg-platform-shell__variant-row">
        <div className="pg-platform-shell__variant-meta">
          <div className="pg-platform-shell__preview-card">
            <span className="pg-platform-shell__preview-eyebrow">Module</span>
            <h4 className="pg-platform-shell__variant-heading">Blog</h4>
            <p className="pg-platform-shell__variant-description">
              Manage the external manifest used to refresh published Blog content.
            </p>
          </div>
        </div>
        <OfficialSourceBlock
          description="Load a Markdown manifest for official Blog posts."
          manifestPath={blogContentManifestPath}
          manifestUrl={blog.manifestUrl}
          state={blog.state}
          error={blog.error}
          placeholder="/blog-content/manifest.json"
          disabled={!canConfigure}
          disabledStatusText={modeDisabledText}
          idleText="No external Blog manifest configured."
          note="The manifest must be app-served or CORS-enabled and list Markdown paths with YAML frontmatter."
          onChange={setBlogContentManifestPath}
          onReload={blog.reload}
        />
      </section>

      <section className="pg-platform-shell__variant-row">
        <div className="pg-platform-shell__variant-meta">
          <div className="pg-platform-shell__preview-card">
            <span className="pg-platform-shell__preview-eyebrow">Module</span>
            <h4 className="pg-platform-shell__variant-heading">Portfolio</h4>
            <p className="pg-platform-shell__variant-description">
              Keep bundled projects available as template references while public Portfolio routes use only official external records.
            </p>
          </div>
        </div>
        <div className="pg-platform-shell__content-source-grid">
          <TemplateReferenceBlock
            description="Bundled project examples remain available for design iteration, previews, and future authoring flows."
            items={[{ label: "template projects", value: templateProjects.length }]}
            previewLinks={templateProjects.slice(0, 3).map((project) => ({ label: project.title, href: `/portfolio/${project.slug}` }))}
          />
          <OfficialSourceBlock
            description="Load the canonical public Portfolio catalog from a dedicated manifest."
            manifestPath={portfolioContentManifestPath}
            manifestUrl={portfolio.manifestUrl}
            state={portfolio.state}
            error={portfolio.error}
            placeholder="/portfolio-content/manifest.json"
            disabled={!canConfigure}
            disabledStatusText={modeDisabledText}
            idleText="No official source configured. Public Portfolio display stays unpublished."
            note="Public Portfolio display uses only official source data. An empty path leaves Portfolio publicly unpublished."
            onChange={setPortfolioContentManifestPath}
            onReload={portfolio.reload}
          />
        </div>
      </section>

      <section className="pg-platform-shell__variant-row">
        <div className="pg-platform-shell__variant-meta">
          <div className="pg-platform-shell__preview-card">
            <span className="pg-platform-shell__preview-eyebrow">Module</span>
            <h4 className="pg-platform-shell__variant-heading">Showcase</h4>
            <p className="pg-platform-shell__variant-description">
              Keep bundled collections and stories as reference material while public Showcase routes use only official external narratives.
            </p>
          </div>
        </div>
        <div className="pg-platform-shell__content-source-grid">
          <TemplateReferenceBlock
            description="Bundled case-study examples remain available for internal reference and future preview tooling."
            items={[
              { label: "template collections", value: templateShowcaseCollections.length },
              { label: "template stories", value: templateShowcaseStories.length },
            ]}
            previewLinks={templateShowcaseCollections.slice(0, 3).map((collection) => ({ label: collection.title, href: `/showcase/${collection.slug}` }))}
          />
          <OfficialSourceBlock
            description="Load curated Showcase collections and stories from a separate manifest that references official Portfolio slugs."
            manifestPath={showcaseContentManifestPath}
            manifestUrl={showcase.manifestUrl}
            state={showcase.state}
            error={showcase.error}
            placeholder="/showcase-content/manifest.json"
            disabled={!canConfigure || portfolio.state === "loading"}
            disabledStatusText={!canConfigure ? modeDisabledText : "Waiting for official Portfolio content…"}
            idleText="No official source configured. Public Showcase display stays unpublished."
            note="Public Showcase display uses only official source data. Official stories must reference official Portfolio projects."
            onChange={setShowcaseContentManifestPath}
            onReload={showcase.reload}
          />
        </div>
      </section>
    </div>
  );
}
