import type { ReactNode } from "react";
import { LuArrowLeft, LuColumns2, LuCopy, LuFileText, LuHouse, LuPrinter, LuTrash2, LuEye, LuFileSearch } from "react-icons/lu";
import { classNames } from "../../../../shared/lib/classNames";
import type { SaveState, SurfaceMode } from "../../resume.constants";
import { resumeSurfaceModes } from "../../resume.constants";
import { ResumeEditorIconAction } from "./ResumeEditorIconAction";

const surfaceIcons = { form: LuFileText, split: LuColumns2, preview: LuEye };
const surfaceLabels = { form: "Form", split: "Split", preview: "Preview" };

interface ResumeEditorTopbarProps {
  resumeId: string;
  title: string;
  targetRole: string;
  saveState: SaveState;
  surfaceMode: SurfaceMode;
  setSurfaceMode: (mode: SurfaceMode) => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onPrint: () => void;
  onOpenA4Preview?: () => void;
  languageControls?: ReactNode;
}

export function ResumeEditorTopbar({
  resumeId, title, targetRole, saveState, surfaceMode, setSurfaceMode,
  onDuplicate, onDelete, onPrint, onOpenA4Preview, languageControls,
}: ResumeEditorTopbarProps) {
  return (
    <header className="pg-resume-editor__topbar">
      <div className={classNames("o-container", "pg-resume-editor__frame", "pg-resume-editor__topbar-inner", surfaceMode === "split" ? "pg-resume-editor__topbar-inner--split" : undefined)}>
        <div className="pg-resume-editor__topbar-group pg-resume-editor__topbar-group--nav">
          <ResumeEditorIconAction to="/resume" icon={LuHouse} label="Workspace" />
          <ResumeEditorIconAction to={`/resume/my/${resumeId}`} icon={LuArrowLeft} label="Back to Preview" />
        </div>
        <div className="pg-resume-editor__context">
          <span className="pg-resume-index__eyebrow">Editing Resume</span>
          <div className="pg-resume-editor__context-row">
            <h1 className="pg-resume-editor__title">{title || "Untitled resume"}</h1>
            {targetRole ? <span className="pg-resume-editor__target-role">{targetRole}</span> : null}
          </div>
          <span className="pg-resume-editor__status" data-state={saveState} aria-live="polite">
            {saveState === "saved" ? "Saved" : saveState === "saving" ? "Saving..." : "Unsaved changes"}
          </span>
        </div>
        <div className="pg-resume-editor__topbar-group pg-resume-editor__topbar-group--actions">
          {languageControls}
          <div className="pg-resume-editor__surface-toggle" role="group" aria-label="Editor surfaces">
            {resumeSurfaceModes.map((mode) => <ResumeEditorIconAction key={mode} icon={surfaceIcons[mode]} label={surfaceLabels[mode]} active={surfaceMode === mode} onClick={() => setSurfaceMode(mode)} />)}
          </div>
          <div className="pg-resume-editor__utility-actions">
            {surfaceMode === "form" && onOpenA4Preview ? <ResumeEditorIconAction icon={LuFileSearch} label="Open A4 preview" onClick={onOpenA4Preview} /> : null}
            <ResumeEditorIconAction icon={LuPrinter} label="Print" onClick={onPrint} />
            <ResumeEditorIconAction icon={LuCopy} label="Duplicate" onClick={onDuplicate} />
            <ResumeEditorIconAction icon={LuTrash2} label="Delete" destructive onClick={onDelete} />
          </div>
        </div>
      </div>
    </header>
  );
}
