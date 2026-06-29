import type { HomeVisualPresetId } from "../../app/preferences/types";

const visualCopy: Record<HomeVisualPresetId, { label: string; tag: string }> = {
  "profile-matrix": { label: "Data Stream", tag: "Live profile matrix" },
  "competency-radar": { label: "Competency Radar", tag: "Skill signal map" },
  "capability-map": { label: "Capability Map", tag: "Systems relationship view" },
  "impact-grid": { label: "Impact Grid", tag: "Outcome portfolio scan" },
};

function CompetencyRadar() {
  return (
    <svg className="p-home-hero__radar" viewBox="0 0 240 240" role="presentation" aria-hidden="true">
      <polygon className="p-home-hero__radar-ring" points="120,20 206,70 206,170 120,220 34,170 34,70" />
      <polygon className="p-home-hero__radar-ring" points="120,50 180,85 180,155 120,190 60,155 60,85" />
      <polygon className="p-home-hero__radar-ring" points="120,80 154,100 154,140 120,160 86,140 86,100" />
      <line x1="120" y1="20" x2="120" y2="220" />
      <line x1="34" y1="70" x2="206" y2="170" />
      <line x1="206" y1="70" x2="34" y2="170" />
      <polygon className="p-home-hero__radar-shape" points="120,42 190,92 170,162 120,190 58,156 72,82" />
      <circle cx="120" cy="42" r="4" />
      <circle cx="190" cy="92" r="4" />
      <circle cx="170" cy="162" r="4" />
      <circle cx="120" cy="190" r="4" />
      <circle cx="58" cy="156" r="4" />
      <circle cx="72" cy="82" r="4" />
    </svg>
  );
}

function CapabilityMap() {
  return (
    <div className="p-home-hero__capability-map" aria-hidden="true">
      <span className="p-home-hero__capability-node p-home-hero__capability-node--core" />
      <span className="p-home-hero__capability-node p-home-hero__capability-node--one" />
      <span className="p-home-hero__capability-node p-home-hero__capability-node--two" />
      <span className="p-home-hero__capability-node p-home-hero__capability-node--three" />
      <span className="p-home-hero__capability-node p-home-hero__capability-node--four" />
      <span className="p-home-hero__capability-link p-home-hero__capability-link--one" />
      <span className="p-home-hero__capability-link p-home-hero__capability-link--two" />
      <span className="p-home-hero__capability-link p-home-hero__capability-link--three" />
      <span className="p-home-hero__capability-link p-home-hero__capability-link--four" />
    </div>
  );
}

function ImpactGrid() {
  return (
    <div className="p-home-hero__impact-grid" aria-hidden="true">
      <span className="p-home-hero__impact-cell p-home-hero__impact-cell--primary" />
      <span className="p-home-hero__impact-cell" />
      <span className="p-home-hero__impact-cell" />
      <span className="p-home-hero__impact-cell p-home-hero__impact-cell--wide" />
      <span className="p-home-hero__impact-bar p-home-hero__impact-bar--one" />
      <span className="p-home-hero__impact-bar p-home-hero__impact-bar--two" />
      <span className="p-home-hero__impact-bar p-home-hero__impact-bar--three" />
    </div>
  );
}

export function HomeHeroVisual({ visualPresetId }: { visualPresetId: HomeVisualPresetId }) {
  const copy = visualCopy[visualPresetId];

  return (
    <div className="p-home-hero__visual" data-home-visual={visualPresetId} aria-hidden="true">
      <div className="p-home-hero__visual-panel">
        <span className="p-home-hero__visual-label">{copy.label}</span>
        <span className="p-home-hero__visual-tag">{copy.tag}</span>
      </div>
      {visualPresetId === "profile-matrix" ? (
        <>
          <div className="p-home-hero__visual-grid" />
          <div className="p-home-hero__visual-city" />
        </>
      ) : null}
      {visualPresetId === "competency-radar" ? <CompetencyRadar /> : null}
      {visualPresetId === "capability-map" ? <CapabilityMap /> : null}
      {visualPresetId === "impact-grid" ? <ImpactGrid /> : null}
    </div>
  );
}
