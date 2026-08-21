import type { ReactNode } from "react";
import type { ResumeDesignSettings } from "../../../../../content/types";
import type { SaveState } from "../../../resume.constants";
import { resumeContentWidthOptions, resumeSectionSpacingOptions, resumeThemeOptions } from "../../../resumeDesign";

function labelFor<T extends string>(options: Array<{ id: T; label: string }>, value: T) {
  return options.find((option) => option.id === value)?.label ?? value;
}

export default function ResumeDesignSummary({
  design,
  saveState,
  overrideCount,
  aside = false,
  reference,
  onOpenPreview,
}: {
  design: ResumeDesignSettings;
  saveState: SaveState;
  overrideCount: number;
  aside?: boolean;
  reference?: ReactNode;
  onOpenPreview?: () => void;
}) {
  const theme = labelFor(resumeThemeOptions, design.themeId);
  const contentWidth = labelFor(resumeContentWidthOptions, design.contentWidth);
  const sectionSpacing = labelFor(resumeSectionSpacingOptions, design.sectionSpacing);

  if (!aside) {
    return (
      <header id="resume-look-summary" tabIndex={-1} className="pg-resume-look-summary pg-resume-look-summary--strip">
        <dl className="pg-resume-look-summary__facts">
          <div><dt>Theme</dt><dd>{theme}</dd></div>
          <div><dt>Width</dt><dd>{contentWidth}</dd></div>
          <div><dt>Spacing</dt><dd>{sectionSpacing}</dd></div>
        </dl>
        <span className="pg-resume-look-summary__save-state" data-state={saveState} aria-live="polite">
          {saveState === "saving" ? "Saving" : saveState === "unsaved" ? "Unsaved changes" : "Saved"}
        </span>
      </header>
    );
  }

  return (
    <aside className="c-card pg-resume-look-summary pg-resume-look-summary--aside" aria-label="Resume design summary">
      <header className="pg-resume-look-summary__aside-header">
        <span className="pg-resume-look-summary__label">Design Summary</span>
        <span className="pg-resume-look-summary__save-state" data-state={saveState} aria-live="polite">
          {saveState === "saving" ? "Saving" : saveState === "unsaved" ? "Unsaved" : "Saved"}
        </span>
      </header>
      <dl className="pg-resume-look-summary__facts pg-resume-look-summary__facts--stacked">
        <div><dt>Theme</dt><dd>{theme}</dd></div>
        <div><dt>Content width</dt><dd>{contentWidth}</dd></div>
        <div><dt>Section spacing</dt><dd>{sectionSpacing}</dd></div>
        <div><dt>Overrides</dt><dd>{overrideCount ? `${overrideCount} active` : "None"}</dd></div>
      </dl>
      {reference ? <div className="pg-resume-look-summary__reference"><span className="pg-resume-look-summary__reference-title">Live reference</span>{reference}</div> : null}
      {onOpenPreview ? <button type="button" className="c-button c-button--secondary pg-resume-look-summary__preview-button" onClick={onOpenPreview}>Open Full Preview</button> : null}
    </aside>
  );
}
