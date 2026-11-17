import { getAppUiStrings } from "../i18n/appStrings";
import { useAppPreferences } from "./AppPreferencesProvider";
import {
  appearanceDensityOptions,
  cornerStyleOptions,
  elevationStyleOptions,
  feedbackMotionOptions,
  featuredNavPairStyleOptions,
  interactionStyleOptions,
  languageOptions,
  motionProfileOptions,
  screenLayoutModeOptions,
  surfaceStyleOptions,
  transitionStyleOptions,
} from "./config";
import type {
  AppLocale,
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
    locale,
    screenLayoutMode,
    setAppearanceDensity,
    setCornerStyle,
    setElevationStyle,
    setFeaturedNavPairStyle,
    setInteractionStyle,
    setLocale,
    setScreenLayoutMode,
    setSurfaceStyle,
    surfaceStyle,
  } = useAppPreferences();

  const strings = getAppUiStrings(locale);

  return (
    <section className="pg-platform-shell__variant-group">
      <header className="pg-platform-shell__settings-subsection">
        <h5 className="pg-platform-shell__variant-group-title">{strings.interfaceSystem}</h5>
        <p className="pg-platform-shell__settings-helper">{strings.interfaceSystemSummary}</p>
      </header>
      <div className="pg-platform-shell__system-layout">
        <div className="pg-platform-shell__system-controls">
          <PreferenceSelect<AppLocale>
            id={`${idPrefix}-app-locale`}
            label={strings.language}
            description={strings.languageDescription}
            options={languageOptions}
            value={locale}
            onChange={setLocale}
          />
          <PreferenceSelect<AppearanceDensityId>
            id={`${idPrefix}-appearance-density`}
            label={strings.density}
            description={strings.densityDescription}
            options={appearanceDensityOptions}
            value={appearanceDensity}
            onChange={setAppearanceDensity}
          />
          <PreferenceSelect<SurfaceStyleId>
            id={`${idPrefix}-surface-style`}
            label={strings.surface}
            description={strings.surfaceDescription}
            options={surfaceStyleOptions}
            value={surfaceStyle}
            onChange={setSurfaceStyle}
          />
          <PreferenceSelect<ScreenLayoutModeId>
            id={`${idPrefix}-screen-layout-mode`}
            label={strings.screenLayout}
            description={strings.screenLayoutDescription}
            options={screenLayoutModeOptions}
            value={screenLayoutMode}
            onChange={setScreenLayoutMode}
          />
          <PreferenceSelect<CornerStyleId>
            id={`${idPrefix}-corner-style`}
            label={strings.corners}
            description={strings.cornersDescription}
            options={cornerStyleOptions}
            value={cornerStyle}
            onChange={setCornerStyle}
          />
          <PreferenceSelect<ElevationStyleId>
            id={`${idPrefix}-elevation-style`}
            label={strings.elevation}
            description={strings.elevationDescription}
            options={elevationStyleOptions}
            value={elevationStyle}
            onChange={setElevationStyle}
          />
          <PreferenceSelect<InteractionStyleId>
            id={`${idPrefix}-interaction-style`}
            label={strings.interaction}
            description={strings.interactionDescription}
            options={interactionStyleOptions}
            value={interactionStyle}
            onChange={setInteractionStyle}
          />
          <PreferenceSelect<FeaturedNavPairStyleId>
            id={`${idPrefix}-featured-nav-pair-style`}
            label={strings.featuredNavPair}
            description={strings.featuredNavPairDescription}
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
          aria-label={strings.interfaceSystem}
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
    locale,
    motionProfile,
    setFeedbackMotion,
    setMotionProfile,
    setTransitionStyle,
    transitionStyle,
  } = useAppPreferences();
  const strings = getAppUiStrings(locale);

  return (
    <section className="pg-platform-shell__variant-group">
      <header className="pg-platform-shell__settings-subsection">
        <h5 className="pg-platform-shell__variant-group-title">{strings.systemMotion}</h5>
        <p className="pg-platform-shell__settings-helper">{strings.systemMotionSummary}</p>
      </header>
      <div className="pg-platform-shell__system-layout">
        <div className="pg-platform-shell__system-controls">
          <PreferenceSelect<MotionProfileId>
            id={`${idPrefix}-motion-profile`}
            label={strings.motionProfile}
            description={strings.motionProfileDescription}
            options={motionProfileOptions}
            value={motionProfile}
            onChange={setMotionProfile}
          />
          <PreferenceSelect<TransitionStyleId>
            id={`${idPrefix}-transition-style`}
            label={strings.transition}
            description={strings.transitionDescription}
            options={transitionStyleOptions}
            value={transitionStyle}
            onChange={setTransitionStyle}
          />
          <PreferenceSelect<FeedbackMotionId>
            id={`${idPrefix}-feedback-motion`}
            label={strings.feedbackMotion}
            description={strings.feedbackMotionDescription}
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
          aria-label={strings.systemMotion}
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
