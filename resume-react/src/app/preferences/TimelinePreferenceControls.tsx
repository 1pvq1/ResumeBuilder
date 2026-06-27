import { useState } from "react";
import CyberpunkTimeline from "../../shared/ui/CyberpunkTimeline";
import { useAppPreferences } from "./AppPreferencesProvider";
import { CyberpunkPreviewScope } from "./CyberpunkPreviewScope";
import { getGlobalTimelineAppearance, resolveTimelineAppearance } from "./timelineAppearance";
import { timelineAppearanceControls, timelineMotionControls, type TimelineControlDefinition } from "./timelineSettingsConfig";
import type { TimelineAppearance, TimelineModuleId } from "./types";

const timelinePreviewItems = [
  {
    id: "timeline-now",
    title: "Platform Refactor",
    subtitle: "Shared component system",
    meta: "Now",
    body: "Timeline preferences resolve for each module.",
    details: ["Scoped appearance", "Accessible disclosure"],
  },
  {
    id: "timeline-earlier",
    title: "Foundation",
    subtitle: "Visual primitives",
    meta: "Earlier",
    body: "The same timeline can be shaped independently in Blog and Resume.",
  },
];

function useTimelineSettingsState() {
  const [target, setTarget] = useState<"global" | TimelineModuleId>("global");
  const { cyberpunk, darkness, mode, resetTimelineAppearance, setTimelineAppearance } = useAppPreferences();
  const appearance = target === "global" ? getGlobalTimelineAppearance(cyberpunk) : resolveTimelineAppearance(cyberpunk, target);
  const hasOverride = target !== "global" && Boolean(cyberpunk.timelineOverrides[target]);

  return {
    appearance,
    cyberpunk,
    darkness,
    hasOverride,
    mode,
    resetTimelineAppearance,
    setTarget,
    setTimelineAppearance,
    target,
  };
}

function TimelineTargetControls({
  hasOverride,
  onReset,
  onTargetChange,
  target,
}: {
  hasOverride: boolean;
  onReset: (moduleId: TimelineModuleId) => void;
  onTargetChange: (target: "global" | TimelineModuleId) => void;
  target: "global" | TimelineModuleId;
}) {
  return (
    <div className="pg-platform-shell__variant-meta">
      <label className="pg-platform-shell__preferences-field">
        <span className="pg-platform-shell__field-label">Apply to</span>
        <select
          className="pg-platform-shell__theme-select"
          value={target}
          onChange={(event) => onTargetChange(event.target.value as "global" | TimelineModuleId)}
        >
          <option value="global">Global defaults</option>
          <option value="resume">Resume experience</option>
          <option value="blog">Blog chronology</option>
        </select>
      </label>
      {target !== "global" && hasOverride ? (
        <button type="button" className="c-button c-button--ghost" onClick={() => onReset(target)}>
          Reset to global
        </button>
      ) : null}
    </div>
  );
}

function TimelineControlRow({
  appearance,
  control,
  onChange,
  target,
}: {
  appearance: TimelineAppearance;
  control: TimelineControlDefinition;
  onChange: <K extends keyof TimelineAppearance>(target: "global" | TimelineModuleId, key: K, value: TimelineAppearance[K]) => void;
  target: "global" | TimelineModuleId;
}) {
  return (
    <article className="pg-platform-shell__variant-row pg-platform-shell__timeline-control-row">
      <div className="pg-platform-shell__variant-meta">
        <div>
          <h4 className="pg-platform-shell__variant-title">{control.label}</h4>
          <p className="pg-platform-shell__variant-description">{control.description}</p>
        </div>
        <select
          className="pg-platform-shell__theme-select"
          aria-label={control.label}
          value={appearance[control.key]}
          onChange={(event) => onChange(target, control.key, event.target.value as TimelineAppearance[typeof control.key])}
        >
          {control.options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}

function TimelineMotionWireframe({ motionId }: { motionId: TimelineAppearance["motionId"] }) {
  return (
    <div className="pg-platform-shell__motion-wireframe" data-motion={motionId} aria-label="Timeline motion preview">
      <div className="pg-platform-shell__motion-rail" aria-hidden="true">
        <span className="pg-platform-shell__motion-node pg-platform-shell__motion-node--primary" />
        <span className="pg-platform-shell__motion-path" />
        <span className="pg-platform-shell__motion-node" />
        <span className="pg-platform-shell__motion-path pg-platform-shell__motion-path--offset" />
        <span className="pg-platform-shell__motion-node pg-platform-shell__motion-node--small" />
      </div>
      <div className="pg-platform-shell__motion-frames" aria-hidden="true">
        <span className="pg-platform-shell__motion-frame pg-platform-shell__motion-frame--one" />
        <span className="pg-platform-shell__motion-frame pg-platform-shell__motion-frame--two" />
        <span className="pg-platform-shell__motion-frame pg-platform-shell__motion-frame--three" />
      </div>
    </div>
  );
}

export function TimelineAppearanceControls() {
  const {
    appearance,
    cyberpunk,
    darkness,
    hasOverride,
    mode,
    resetTimelineAppearance,
    setTarget,
    setTimelineAppearance,
    target,
  } = useTimelineSettingsState();

  return (
    <section className="pg-platform-shell__variant-group">
      <header className="pg-platform-shell__settings-subsection">
        <h5 className="pg-platform-shell__variant-group-title">Timeline System</h5>
        <p className="pg-platform-shell__settings-helper">Apply global defaults or create an independent Resume or Blog timeline appearance.</p>
      </header>
      <div className="pg-platform-shell__timeline-layout">
        <div className="pg-platform-shell__timeline-controls" tabIndex={0}>
          <TimelineTargetControls
            hasOverride={hasOverride}
            onReset={resetTimelineAppearance}
            onTargetChange={setTarget}
            target={target}
          />
          <div className="pg-platform-shell__variant-grid">
            {timelineAppearanceControls.map((control) => (
              <TimelineControlRow
                key={control.key}
                appearance={appearance}
                control={control}
                onChange={setTimelineAppearance}
                target={target}
              />
            ))}
          </div>
        </div>
        <CyberpunkPreviewScope
          cyberpunk={cyberpunk}
          mode={mode}
          darkness={darkness}
          className="pg-platform-shell__timeline-preview"
        >
          <CyberpunkTimeline
            appearance={appearance}
            detailsMode={appearance.detailsMode}
            items={timelinePreviewItems}
          />
        </CyberpunkPreviewScope>
      </div>
    </section>
  );
}

export function TimelineMotionControls() {
  const {
    appearance,
    hasOverride,
    resetTimelineAppearance,
    setTarget,
    setTimelineAppearance,
    target,
  } = useTimelineSettingsState();

  return (
    <section className="pg-platform-shell__variant-group">
      <header className="pg-platform-shell__settings-subsection">
        <h5 className="pg-platform-shell__variant-group-title">Timeline Motion</h5>
        <p className="pg-platform-shell__settings-helper">Configure movement separately from timeline structure and surface styling.</p>
      </header>
      <div className="pg-platform-shell__timeline-layout pg-platform-shell__timeline-layout--motion">
        <div className="pg-platform-shell__timeline-controls">
          <TimelineTargetControls
            hasOverride={hasOverride}
            onReset={resetTimelineAppearance}
            onTargetChange={setTarget}
            target={target}
          />
          <div className="pg-platform-shell__variant-grid">
            {timelineMotionControls.map((control) => (
              <TimelineControlRow
                key={control.key}
                appearance={appearance}
                control={control}
                onChange={setTimelineAppearance}
                target={target}
              />
            ))}
          </div>
        </div>
        <div className="pg-platform-shell__timeline-preview pg-platform-shell__timeline-preview--wireframe">
          <TimelineMotionWireframe motionId={appearance.motionId} />
        </div>
      </div>
    </section>
  );
}
