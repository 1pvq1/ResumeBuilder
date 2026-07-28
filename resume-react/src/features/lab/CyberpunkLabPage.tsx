import { siteProfile } from "../../content/site";
import { useAppPreferences } from "../../app/preferences/AppPreferencesProvider";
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
import TagList from "../../shared/ui/TagList";
import AvatarFrame from "../../shared/ui/components/AvatarFrame";
import Notice from "../../shared/ui/components/Notice";
import Progress from "../../shared/ui/components/Progress";
import Field from "../../shared/ui/primitives/Field";
import Glyph, { type GlyphName } from "../../shared/ui/primitives/Glyph";
import Slider from "../../shared/ui/primitives/Slider";
import Toggle from "../../shared/ui/primitives/Toggle";
import Timeline from "../../shared/ui/patterns/Timeline";
import { LabScope } from "./components/LabScope";
import { LabSection } from "./components/LabSection";
import { cyberpunkTimelineFixture } from "./fixtures/timeline.fixture";
import "./pages/cyberpunk-lab.page.css";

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

      <LabSection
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
                    <Glyph key={icon} name={icon as "user" | "code" | "inventory" | "settings"} />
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
      </LabSection>

      <LabSection title="Actions" description="Buttons, default shells, and interaction states.">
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
      </LabSection>

      <LabSection title="Fields and Controls" description="Input shells, toggles, and slider families from page one of the atlas.">
        <div className="cp-lab__gallery">
          {cyberpunkFieldOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, fieldPresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <Field icon="search" placeholder="Search stream" />
                <Field placeholder="Signal lock" value="Focused field" />
                <Field multiline placeholder="System note" value="Multiline frame" />
              </article>
            </LabScope>
          ))}
          {cyberpunkToggleOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, togglePresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <div className="cp-lab__control-row">
                  <Toggle checked={false} label="Standby" />
                  <Toggle checked label="Online" />
                </div>
              </article>
            </LabScope>
          ))}
          {cyberpunkSliderOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, sliderPresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <Slider value={22} />
                <Slider value={58} />
                <Slider value={84} />
              </article>
            </LabScope>
          ))}
        </div>
      </LabSection>

      <LabSection title="Identity and Status" description="Glyphs, avatar frames, tags, progress bars, and accent schemes.">
        <div className="cp-lab__gallery cp-lab__gallery--wide">
          {cyberpunkAccentOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, accentSchemeId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <div className="cp-lab__glyph-grid">
                  {["settings", "user", "map", "inventory", "warning", "target", "shield", "bolt", "network", "cloud", "code", "plus"].map((icon) => (
                    <Glyph key={icon} name={icon as GlyphName} />
                  ))}
                </div>
              </article>
            </LabScope>
          ))}
          {cyberpunkAvatarOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, avatarPresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <AvatarFrame src={siteProfile.avatar} alt={siteProfile.name} size="96px" />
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
                <Progress
                  value={74}
                  label="Status"
                  variant={option.id === "radial" ? "radial" : option.id === "segmented" ? "segmented" : "linear"}
                />
              </article>
            </LabScope>
          ))}
        </div>
      </LabSection>

      <LabSection title="Surfaces and Flow" description="Card shells, profile surfaces, and timeline treatments from page three.">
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
                    <AvatarFrame src={siteProfile.avatar} alt={siteProfile.name} size="72px" />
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
                <Timeline items={[...cyberpunkTimelineFixture]} />
              </article>
            </LabScope>
          ))}
        </div>
      </LabSection>

      <LabSection title="Feedback" description="Success, info, warning, and error notifications across all feedback shell presets.">
        <div className="cp-lab__gallery cp-lab__gallery--wide">
          {cyberpunkFeedbackOptions.map((option) => (
            <LabScope key={option.id} preferences={{ ...cyberpunk, feedbackPresetId: option.id }}>
              <article className="cp-lab__sample">
                <h3>{option.label}</h3>
                <div className="cp-lab__notice-stack">
                  <Notice kind="success" title="Sync Complete" message="Accent and component presets propagated." />
                  <Notice kind="info" title="Atlas Review" message="Internal route remains off the public nav." />
                  <Notice kind="warning" title="Print Guard" message="Shell overlays stay hidden on resume print views." />
                  <Notice kind="error" title="Legacy Drift" message="Deprecated resume CSS should remain reference-only." />
                </div>
              </article>
            </LabScope>
          ))}
        </div>
      </LabSection>
    </div>
  );
}
