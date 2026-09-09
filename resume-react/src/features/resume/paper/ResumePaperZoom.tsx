import type { ResumePreviewZoom } from "../../../app/preferences/types";
import { PAPER_ZOOMS } from "./resumePaper";

export default function ResumePaperZoom({ value, onChange }: { value: ResumePreviewZoom; onChange: (value: ResumePreviewZoom) => void }) {
  return <label className="resume-paper-zoom">Zoom <select aria-label="Paper zoom" value={value} onChange={(event) => onChange(event.target.value as ResumePreviewZoom)}>
    {PAPER_ZOOMS.map((zoom) => <option key={zoom.value} value={zoom.value}>{zoom.label}</option>)}
  </select></label>;
}
