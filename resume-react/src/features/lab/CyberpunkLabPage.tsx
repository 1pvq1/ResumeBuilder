import type { ReactNode } from "react";
import { siteProfile } from "../../content/site";
import { useAppPreferences } from "../../app/preferences/AppPreferencesProvider";
import { DEFAULT_APP_PREFERENCES } from "../../app/preferences/storage";
import {
  cyberpunkAccentOptions,
  cyberpunkAvatarOptions,
  cyberpunkButtonOptions,
  cyberpunkCardOptions,
  cyberpunkFeedbackOptions,
  cyberpunkFieldOptions,
  cyberpunkNavigationOptions,
  cyberpunkProgressOptions,
  cyberpunkSliderOptions,
  cyberpunkTagOptions,
  cyberpunkTimelineOptions,
  cyberpunkToggleOptions,
} from "../../app/preferences/config";
import { getThemeScopeProps } from "../../app/preferences/themeScope";
import type { CyberpunkPreferences } from "../../app/preferences/types";
import TagList from "../../shared/ui/TagList";
import CyberpunkAvatarFrame from "../../shared/ui/CyberpunkAvatarFrame";
import CyberpunkField from "../../shared/ui/CyberpunkField";
import CyberpunkGlyph, { type CyberpunkGlyphName } from "../../shared/ui/CyberpunkGlyph";
import CyberpunkNotice from "../../shared/ui/CyberpunkNotice";
import CyberpunkProgress from "../../shared/ui/CyberpunkProgress";
import CyberpunkSlider from "../../shared/ui/CyberpunkSlider";
import CyberpunkTimeline from "../../shared/ui/CyberpunkTimeline";
import CyberpunkToggle from "../../shared/ui/CyberpunkToggle";
import "./pages/cyberpunk-lab.page.css";

const timelineItems = [
  {
    title: "Resume Experience Stream",
    subtitle: "Shared component migration",
    meta: "2026",
    body: "Timeline nodes now inherit the same cyberpunk preset contract used across the shell and lab.",
    details: ["Experience cards moved into reusable timeline panels.", "Preset changes apply instantly through preferences."],
  },
  {
    title: "Preferences Subsystem",
    subtitle: "App-wide settings",
    meta: "v2",
    body: "Variant families persist under one versioned preferences object.",
  },
];

function LabScope({
  preferences,
  children,
}: {
  preferences: CyberpunkPreferences;
  children: ReactNode;
}) {
  const { darkness, mode } = useAppPreferences();

  return (
    <div
      className="theme-scope cp-scope cp-lab__scope"
      {...getThemeScopeProps({
        ...DEFAULT_APP_PREFERENCES,
        themeId: "cyberpunk",
        mode,
        darkness,
        appMode: "view",
        cyberpunk: preferences,
      })}
    >
      {children}
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="c-card cp-lab__section">
      <header className="cp-lab__section-header">
        <span className="cp-lab__eyebrow">Atlas family</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </header>
      {children}
    </section>
  );
}

export default function CyberpunkLabPage() {
  const { cyberpunk } = useAppPreferences();

  return (
    <div className="o-container o-stack cp-lab">
      <section className="c-card c-card--hero cp-lab__hero">
        <span className="cp-lab__eyebrow">Internal Review Route</span>
        <h1>Cyberpunk Atlas Lab</h1>
        <p>
          This parity surface renders every atlas family, every curated preset, and representative state combinations without exposing the route in public navigation.
        </p>
      </section>

      <Section
        title="Navigation"
        description="Top strips, rail treatment, and segmented HUD navigation language."
      >
        <div className="cp-lab__gallery cp-lab__gallery--wide">
          {cyberpunkNavigationOptions.map((option) => (
            <LabScope
              key={option.id}
              preferences={{ ...cyberpunk, navigationPresetId: option.id }}
            >
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <div className="cp-lab__nav-strip">
                  {["Home", "Resume", "Blog", "Portfolio"].map((item) => (
                    <span key={item} className="pg-platform-shell__nav-link cp-nav-sample__link">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="cp-lab__side-rail">
                  {["user", "code", "inventory", "settings"].map((icon) => (
                    <CyberpunkGlyph key={icon} name={icon as "user" | "code" | "inventory" | "settings"} />
                  ))}
                </div>
                <div className="c-resume-anchor-nav">
                  {["About", "Skills", "Experience"].map((item) => (
                    <span key={item} className="c-resume-anchor-nav__link">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </LabScope>
          ))}
        </div>
      </Section>

      <Section title="Actions" description="Buttons, default shells, and interaction states.">
        <div className="cp-lab__gallery">
          {cyberpunkButtonOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, buttonPresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <div className="cp-lab__button-row">
                  <button type="button" className="c-button c-button--primary">
                    Primary
                  </button>
                  <button type="button" className="c-button c-button--secondary">
                    Hover
                  </button>
                  <button type="button" className="c-button c-button--ghost">
                    Pressed
                  </button>
                </div>
              </article>
            </LabScope>
          ))}
        </div>
      </Section>

      <Section title="Fields and Controls" description="Input shells, toggles, and slider families from page one of the atlas.">
        <div className="cp-lab__gallery">
          {cyberpunkFieldOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, fieldPresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <CyberpunkField icon="search" placeholder="Search stream" />
                <CyberpunkField placeholder="Signal lock" value="Focused field" />
                <CyberpunkField multiline placeholder="System note" value="Multiline frame" />
              </article>
            </LabScope>
          ))}
          {cyberpunkToggleOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, togglePresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <div className="cp-lab__control-row">
                  <CyberpunkToggle checked={false} label="Standby" />
                  <CyberpunkToggle checked label="Online" />
                </div>
              </article>
            </LabScope>
          ))}
          {cyberpunkSliderOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, sliderPresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <CyberpunkSlider value={22} />
                <CyberpunkSlider value={58} />
                <CyberpunkSlider value={84} />
              </article>
            </LabScope>
          ))}
        </div>
      </Section>

      <Section title="Identity and Status" description="Glyphs, avatar frames, tags, progress bars, and accent schemes.">
        <div className="cp-lab__gallery cp-lab__gallery--wide">
          {cyberpunkAccentOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, accentSchemeId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <div className="cp-lab__glyph-grid">
                  {["settings", "user", "map", "inventory", "warning", "target", "shield", "bolt", "network", "cloud", "code", "plus"].map((icon) => (
                    <CyberpunkGlyph key={icon} name={icon as CyberpunkGlyphName} />
                  ))}
                </div>
              </article>
            </LabScope>
          ))}
          {cyberpunkAvatarOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, avatarPresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <CyberpunkAvatarFrame src={siteProfile.avatar} alt={siteProfile.name} size="96px" />
              </article>
            </LabScope>
          ))}
          {cyberpunkTagOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, tagPresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <TagList items={["Selected", "Alert", "Chip"]} />
              </article>
            </LabScope>
          ))}
          {cyberpunkProgressOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, progressPresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <CyberpunkProgress
                  value={74}
                  label="Status"
                  variant={option.id === "radial" ? "radial" : option.id === "segmented" ? "segmented" : "linear"}
                />
              </article>
            </LabScope>
          ))}
        </div>
      </Section>

      <Section title="Surfaces and Flow" description="Card shells, profile surfaces, and timeline treatments from page three.">
        <div className="cp-lab__gallery cp-lab__gallery--wide">
          {cyberpunkCardOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, cardPresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <div className="cp-lab__surface-grid">
                  <article className="c-card c-card--soft cp-lab__card-sample">
                    <span className="cp-lab__eyebrow">Info card</span>
                    <strong>System dossier</strong>
                    <p>Shared cyberpunk shell for public modules and review surfaces.</p>
                  </article>
                  <article className="c-card cp-lab__card-sample">
                    <CyberpunkAvatarFrame src={siteProfile.avatar} alt={siteProfile.name} size="72px" />
                    <strong>{siteProfile.name}</strong>
                    <p>{siteProfile.tagline}</p>
                  </article>
                </div>
              </article>
            </LabScope>
          ))}
          {cyberpunkTimelineOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, timelinePresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <CyberpunkTimeline items={timelineItems} />
              </article>
            </LabScope>
          ))}
        </div>
      </Section>

      <Section title="Feedback" description="Success, info, warning, and error notifications across all feedback shell presets.">
        <div className="cp-lab__gallery cp-lab__gallery--wide">
          {cyberpunkFeedbackOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, feedbackPresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <div className="cp-lab__notice-stack">
                  <CyberpunkNotice kind="success" title="Sync Complete" message="Accent and component presets propagated." />
                  <CyberpunkNotice kind="info" title="Atlas Review" message="Internal route remains off the public nav." />
                  <CyberpunkNotice kind="warning" title="Print Guard" message="Shell overlays stay hidden on resume print views." />
                  <CyberpunkNotice kind="error" title="Legacy Drift" message="Deprecated resume CSS should remain reference-only." />
                </div>
              </article>
            </LabScope>
          ))}
        </div>
      </Section>
    </div>
  );
}
