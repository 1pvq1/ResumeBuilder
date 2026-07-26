import { useAppPreferences } from "./AppPreferencesProvider";
import {
  appearanceDensityOptions,
  cornerStyleOptions,
  elevationStyleOptions,
  feedbackMotionOptions,
  featuredNavPairStyleOptions,
  interactionStyleOptions,
  motionProfileOptions,
  screenLayoutModeOptions,
  surfaceStyleOptions,
  transitionStyleOptions,
} from "./config";
import type {
  AppearanceDensityId,
  CornerStyleId,
  ElevationStyleId,
  FeedbackMotionId,
  FeaturedNavPairStyleId,
  InteractionStyleId,
  MotionProfileId,
  PreferenceOption,
  ScreenLayoutModeId,
  SurfaceStyleId,
  TransitionStyleId,
} from "./types";

function PreferenceSelect<T extends string>({
  id,
  label,
  description,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  options: Array<PreferenceOption<T>>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <article className="pg-platform-shell__variant-row pg-platform-shell__system-control-row">
      <div className="pg-platform-shell__variant-meta">
        <div>
          <h4 className="pg-platform-shell__variant-title">{label}</h4>
          <p className="pg-platform-shell__variant-description">{description}</p>
        </div>
        <select
          id={id}
          className="pg-platform-shell__theme-select"
          aria-label={label}
          value={value}
          onChange={(event) => onChange(event.target.value as T)}
        >
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}

export function AppearancePresetControls({ idPrefix }: { idPrefix: string }) {
  const {
    appearanceDensity,
    cornerStyle,
    elevationStyle,
    featuredNavPairStyle,
    interactionStyle,
    screenLayoutMode,
    setAppearanceDensity,
    setCornerStyle,
    setElevationStyle,
    setFeaturedNavPairStyle,
    setInteractionStyle,
    setScreenLayoutMode,
    setSurfaceStyle,
    surfaceStyle,
  } = useAppPreferences();

  return (
    <section className="pg-platform-shell__variant-group">
      <header className="pg-platform-shell__settings-subsection">
        <h5 className="pg-platform-shell__variant-group-title">Interface System</h5>
        <p className="pg-platform-shell__settings-helper">
          Curated presets tune density, surface layering, corners, elevation, and interaction rhythm across all themes.
        </p>
      </header>
      <div className="pg-platform-shell__system-layout">
        <div className="pg-platform-shell__system-controls">
          <PreferenceSelect<AppearanceDensityId>
            id={`${idPrefix}-appearance-density`}
            label="Density"
            description="Adjust global spacing from compact work mode through presentation scale."
            options={appearanceDensityOptions}
            value={appearanceDensity}
            onChange={setAppearanceDensity}
          />
          <PreferenceSelect<SurfaceStyleId>
            id={`${idPrefix}-surface-style`}
            label="Surface"
            description="Choose clean, layered, glass, or editorial composition for shared panels."
            options={surfaceStyleOptions}
            value={surfaceStyle}
            onChange={setSurfaceStyle}
          />
          <PreferenceSelect<ScreenLayoutModeId>
            id={`${idPrefix}-screen-layout-mode`}
            label="Screen layout"
            description="Coordinate portrait, landscape, or adaptive desktop composition across modules."
            options={screenLayoutModeOptions}
            value={screenLayoutMode}
            onChange={setScreenLayoutMode}
          />
          <PreferenceSelect<CornerStyleId>
            id={`${idPrefix}-corner-style`}
            label="Corners"
            description="Coordinate component geometry from sharp edges to rounded presentation shells."
            options={cornerStyleOptions}
            value={cornerStyle}
            onChange={setCornerStyle}
          />
          <PreferenceSelect<ElevationStyleId>
            id={`${idPrefix}-elevation-style`}
            label="Elevation"
            description="Control whether surfaces sit flat, raised, floating, or ambient."
            options={elevationStyleOptions}
            value={elevationStyle}
            onChange={setElevationStyle}
          />
          <PreferenceSelect<InteractionStyleId>
            id={`${idPrefix}-interaction-style`}
            label="Interaction"
            description="Tune hover and focus feedback from quiet to expressive."
            options={interactionStyleOptions}
            value={interactionStyle}
            onChange={setInteractionStyle}
          />
          <PreferenceSelect<FeaturedNavPairStyleId>
            id={`${idPrefix}-featured-nav-pair-style`}
            label="Featured Nav Pair"
            description="Style the grouped Portfolio and Showcase shell while keeping each destination independently interactive."
            options={featuredNavPairStyleOptions}
            value={featuredNavPairStyle}
            onChange={setFeaturedNavPairStyle}
          />
        </div>
        <div
          className="pg-platform-shell__style-preview"
          data-ui-density={appearanceDensity}
          data-ui-surface={surfaceStyle}
          data-ui-corners={cornerStyle}
          data-ui-elevation={elevationStyle}
          data-ui-interaction={interactionStyle}
          data-ui-layout={screenLayoutMode}
          aria-label="Interface preset preview"
        >
          <span className="pg-platform-shell__style-preview-topbar" aria-hidden="true" />
          <div className="pg-platform-shell__style-preview-grid" aria-hidden="true">
            <span className="pg-platform-shell__style-preview-card pg-platform-shell__style-preview-card--primary" />
            <span className="pg-platform-shell__style-preview-card" />
            <span className="pg-platform-shell__style-preview-card pg-platform-shell__style-preview-card--wide" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function MotionPresetControls({ idPrefix }: { idPrefix: string }) {
  const {
    feedbackMotion,
    motionProfile,
    setFeedbackMotion,
    setMotionProfile,
    setTransitionStyle,
    transitionStyle,
  } = useAppPreferences();

  return (
    <section className="pg-platform-shell__variant-group">
      <header className="pg-platform-shell__settings-subsection">
        <h5 className="pg-platform-shell__variant-group-title">System Motion</h5>
        <p className="pg-platform-shell__settings-helper">
          Set global motion intensity, transition shape, and feedback behavior independently from timeline choreography.
        </p>
      </header>
      <div className="pg-platform-shell__system-layout">
        <div className="pg-platform-shell__system-controls">
          <PreferenceSelect<MotionProfileId>
            id={`${idPrefix}-motion-profile`}
            label="Motion profile"
            description="Bound the intensity of shared interface movement."
            options={motionProfileOptions}
            value={motionProfile}
            onChange={setMotionProfile}
          />
          <PreferenceSelect<TransitionStyleId>
            id={`${idPrefix}-transition-style`}
            label="Transition"
            description="Choose the default shape used by panel and control state changes."
            options={transitionStyleOptions}
            value={transitionStyle}
            onChange={setTransitionStyle}
          />
          <PreferenceSelect<FeedbackMotionId>
            id={`${idPrefix}-feedback-motion`}
            label="Feedback motion"
            description="Select how important interactive feedback announces itself."
            options={feedbackMotionOptions}
            value={feedbackMotion}
            onChange={setFeedbackMotion}
          />
        </div>
        <div
          className="pg-platform-shell__system-motion-preview"
          data-ui-motion={motionProfile}
          data-ui-transition={transitionStyle}
          data-ui-feedback-motion={feedbackMotion}
          aria-label="System motion preview"
        >
          <span className="pg-platform-shell__system-motion-stage" aria-hidden="true">
            <span className="pg-platform-shell__system-motion-frame pg-platform-shell__system-motion-frame--base" />
            <span className="pg-platform-shell__system-motion-frame pg-platform-shell__system-motion-frame--active" />
            <span className="pg-platform-shell__system-motion-cursor" />
          </span>
        </div>
      </div>
    </section>
  );
}
