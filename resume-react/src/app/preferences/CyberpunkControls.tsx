import type { ReactNode } from "react";
import { siteProfile } from "../../content/site";
import TagList from "../../shared/ui/TagList";
import CyberpunkAvatarFrame from "../../shared/ui/CyberpunkAvatarFrame";
import CyberpunkField from "../../shared/ui/CyberpunkField";
import CyberpunkNotice from "../../shared/ui/CyberpunkNotice";
import CyberpunkProgress from "../../shared/ui/CyberpunkProgress";
import CyberpunkSlider from "../../shared/ui/CyberpunkSlider";
import CyberpunkTimeline from "../../shared/ui/CyberpunkTimeline";
import CyberpunkToggle from "../../shared/ui/CyberpunkToggle";
import { useAppPreferences } from "./AppPreferencesProvider";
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
} from "./config";
import { getThemeScopeProps } from "./themeScope";
import type { CyberpunkPreferences, PreferenceOption } from "./types";

interface CyberpunkControlDefinition<K extends keyof CyberpunkPreferences> {
  key: K;
  label: string;
  description: string;
  options: Array<PreferenceOption<CyberpunkPreferences[K]>>;
}

const controlGroups: Array<{
  title: string;
  description: string;
  controls: CyberpunkControlDefinition<keyof CyberpunkPreferences>[];
}> = [
  {
    title: "Accent Scheme",
    description: "Shared color language for glows, highlights, and emphasis.",
    controls: [
      {
        key: "accentSchemeId",
        label: "Accent",
        description: "Curated palette pairings derived from the atlas.",
        options: cyberpunkAccentOptions,
      },
    ],
  },
  {
    title: "Navigation and Controls",
    description: "Preset families for shell navigation and interactive controls.",
    controls: [
      {
        key: "navigationPresetId",
        label: "Navigation",
        description: "Top strip, segmented HUD, or compact rail treatment.",
        options: cyberpunkNavigationOptions,
      },
      {
        key: "buttonPresetId",
        label: "Buttons",
        description: "Primary action language across shell and feature views.",
        options: cyberpunkButtonOptions,
      },
      {
        key: "fieldPresetId",
        label: "Fields",
        description: "Input frames used by settings and internal tools.",
        options: cyberpunkFieldOptions,
      },
      {
        key: "togglePresetId",
        label: "Toggles",
        description: "On/off treatment for compact controls and future settings.",
        options: cyberpunkToggleOptions,
      },
      {
        key: "sliderPresetId",
        label: "Sliders",
        description: "Range tracks and marker language for tonal adjustments.",
        options: cyberpunkSliderOptions,
      },
    ],
  },
  {
    title: "Identity and Status",
    description: "Avatar, tag, and progress treatments from the atlas status sheet.",
    controls: [
      {
        key: "avatarPresetId",
        label: "Avatar",
        description: "Frame geometry for profile identity modules.",
        options: cyberpunkAvatarOptions,
      },
      {
        key: "tagPresetId",
        label: "Tags",
        description: "Chip geometry for metadata and status labels.",
        options: cyberpunkTagOptions,
      },
      {
        key: "progressPresetId",
        label: "Progress",
        description: "Linear, segmented, and radial progress display patterns.",
        options: cyberpunkProgressOptions,
      },
    ],
  },
  {
    title: "Surfaces and Feedback",
    description: "Larger structural components and notification shells.",
    controls: [
      {
        key: "cardPresetId",
        label: "Cards",
        description: "Primary card shell for feature sections and panels.",
        options: cyberpunkCardOptions,
      },
      {
        key: "timelinePresetId",
        label: "Timelines",
        description: "Experience flow treatment for structured history blocks.",
        options: cyberpunkTimelineOptions,
      },
      {
        key: "feedbackPresetId",
        label: "Feedback",
        description: "Notification shell treatment for transient system events.",
        options: cyberpunkFeedbackOptions,
      },
    ],
  },
];

function PreviewScope({
  cyberpunk,
  children,
  mode,
  darkness,
}: {
  cyberpunk: CyberpunkPreferences;
  children: ReactNode;
  mode: "light" | "dark";
  darkness: number;
}) {
  const props = getThemeScopeProps({
    themeId: "cyberpunk",
    mode,
    darkness,
    appMode: "view",
    cyberpunk,
  });

  return (
    <div className="theme-scope cp-scope pg-platform-shell__cyberpunk-preview" {...props}>
      {children}
    </div>
  );
}

function renderPreview(key: keyof CyberpunkPreferences, cyberpunk: CyberpunkPreferences) {
  switch (key) {
    case "accentSchemeId":
      return (
        <div className="pg-platform-shell__preview-row">
          <button type="button" className="c-button c-button--primary">
            Signal
          </button>
          <TagList items={["sync", "atlas"]} />
        </div>
      );
    case "navigationPresetId":
      return (
        <div className="pg-platform-shell__preview-row pg-platform-shell__preview-row--nav">
          {["Home", "Resume", "Lab"].map((item) => (
            <span key={item} className="pg-platform-shell__nav-link cp-nav-sample__link">
              {item}
            </span>
          ))}
        </div>
      );
    case "buttonPresetId":
      return (
        <div className="pg-platform-shell__preview-row">
          <button type="button" className="c-button c-button--primary">
            Launch
          </button>
          <button type="button" className="c-button c-button--secondary">
            Route
          </button>
        </div>
      );
    case "fieldPresetId":
      return <CyberpunkField icon="code" placeholder="Initialize node" value="atlas://component" />;
    case "togglePresetId":
      return (
        <div className="pg-platform-shell__preview-row">
          <CyberpunkToggle checked label="Enabled" />
          <CyberpunkToggle checked={false} label="Standby" />
        </div>
      );
    case "sliderPresetId":
      return <CyberpunkSlider value={62} />;
    case "avatarPresetId":
      return <CyberpunkAvatarFrame src={siteProfile.avatar} alt={siteProfile.name} size="72px" />;
    case "tagPresetId":
      return <TagList items={["status", "selected", "focus"]} />;
    case "progressPresetId":
      return (
        <CyberpunkProgress
          value={68}
          label="System load"
          variant={
            cyberpunk.progressPresetId === "radial"
              ? "radial"
              : cyberpunk.progressPresetId === "segmented"
                ? "segmented"
                : "linear"
          }
        />
      );
    case "cardPresetId":
      return (
        <article className="c-card c-card--soft pg-platform-shell__preview-card">
          <span className="pg-platform-shell__preview-eyebrow">Card shell</span>
          <strong>Profile matrix</strong>
        </article>
      );
    case "timelinePresetId":
      return (
        <CyberpunkTimeline
          items={[
            {
              title: "Platform Refactor",
              subtitle: "Resume system",
              meta: "Now",
              body: "Shared atlas primitives wired into the public experience.",
            },
          ]}
        />
      );
    case "feedbackPresetId":
      return <CyberpunkNotice kind="info" title="Variant Sync" message="Preset changes apply to live surfaces immediately." />;
    default:
      return null;
  }
}

function CyberpunkControlRow<K extends keyof CyberpunkPreferences>({
  control,
}: {
  control: CyberpunkControlDefinition<K>;
}) {
  const { cyberpunk, darkness, mode, setCyberpunkPreference } = useAppPreferences();
  const previewPreferences = {
    ...cyberpunk,
    [control.key]: cyberpunk[control.key],
  } as CyberpunkPreferences;

  return (
    <article className="pg-platform-shell__variant-row">
      <div className="pg-platform-shell__variant-meta">
        <div>
          <h4 className="pg-platform-shell__variant-title">{control.label}</h4>
          <p className="pg-platform-shell__variant-description">{control.description}</p>
        </div>
        <label className="pg-platform-shell__preferences-field">
          <span className="u-screen-reader-only">{control.label}</span>
          <select
            className="pg-platform-shell__theme-select"
            value={cyberpunk[control.key]}
            onChange={(event) =>
              setCyberpunkPreference(control.key, event.target.value as CyberpunkPreferences[K])
            }
          >
            {control.options.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <PreviewScope cyberpunk={previewPreferences} mode={mode} darkness={darkness}>
        {renderPreview(control.key, previewPreferences)}
      </PreviewScope>
    </article>
  );
}

export default function CyberpunkControls() {
  const { mode } = useAppPreferences();

  return (
    <div className="pg-platform-shell__cyberpunk-groups">
      <header className="pg-platform-shell__settings-subsection">
        <p className="pg-platform-shell__settings-eyebrow">Cyberpunk Components</p>
        <h4 className="pg-platform-shell__variant-heading">Atlas Variants</h4>
        <p className="pg-platform-shell__settings-helper">
          {mode === "dark"
            ? "Dark mode previews stay close to the atlas source material."
            : "Light mode previews keep the same geometry while adapting the palette."}
        </p>
      </header>

      {controlGroups.map((group) => (
        <section key={group.title} className="pg-platform-shell__variant-group">
          <header className="pg-platform-shell__settings-subsection">
            <h5 className="pg-platform-shell__variant-group-title">{group.title}</h5>
            <p className="pg-platform-shell__settings-helper">{group.description}</p>
          </header>

          <div className="pg-platform-shell__variant-grid">
            {group.controls.map((control) => (
              <CyberpunkControlRow key={control.key} control={control} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
