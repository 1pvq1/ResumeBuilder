import type { ResumeTemplateViewMode } from "../../../../content/types";
import { resumeTemplateViewModes } from "../../config";

export default function ResumeTemplateViewSwitcher({
  value,
  onChange,
}: {
  value: ResumeTemplateViewMode;
  onChange: (mode: ResumeTemplateViewMode) => void;
}) {
  return (
    <div className="pg-resume-template-view-switcher" role="group" aria-label="Resume template display mode">
      {resumeTemplateViewModes.map((mode) => (
        <button
          key={mode.id}
          type="button"
          className={`c-button ${value === mode.id ? "c-button--primary" : "c-button--secondary"}`}
          aria-pressed={value === mode.id}
          onClick={() => onChange(mode.id)}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
}
