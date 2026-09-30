import type { ResumePreviewZoom } from "../../../app/preferences/types";

export const RESUME_PAPER = {
  width: 210, height: 297, top: 9, right: 8, bottom: 10, left: 8,
  pixelsPerMm: 96 / 25.4,
} as const;

export interface ResumePaperPage {
  content: HTMLElement[];
  location: string;
}

export type ResumePrintViewMode = "pages" | "grid";

const PAPER_DESTINATION_CLASS = "resume-paper-destination";
const PAPER_ANCHOR_HOST_CLASS = "resume-paper-anchor-host";

export function resolvePaperZoom(zoom: ResumePreviewZoom, width: number, height: number) {
  const paperWidth = RESUME_PAPER.width * RESUME_PAPER.pixelsPerMm;
  const paperHeight = RESUME_PAPER.height * RESUME_PAPER.pixelsPerMm;
  if (zoom === "fit-width") return Math.max(0.1, Math.min(1.25, width / paperWidth));
  if (zoom === "fit-page") return Math.max(0.1, Math.min(1.25, width / paperWidth, height / paperHeight));
  return Number(zoom) / 100;
}

export const PAPER_ZOOMS: { value: ResumePreviewZoom; label: string }[] = [
  { value: "fit-width", label: "Fit width" }, { value: "fit-page", label: "Fit page" },
  { value: "50", label: "50%" }, { value: "75", label: "75%" },
  { value: "100", label: "100%" }, { value: "125", label: "125%" },
];

/** Clones are DOM from our own renderer, never HTML interpolated from user input. */
export function clonePaperContent(nodes: HTMLElement[], decorative = false) {
  return nodes.map((node) => {
    const clone = node.cloneNode(true) as HTMLElement;
    for (const element of [clone, ...clone.querySelectorAll<HTMLElement>("*")]) {
      element.removeAttribute("data-preview-highlighted");
      if (!decorative && element.dataset.paperAnchor) {
        const anchor = element.dataset.paperAnchor;
        element.removeAttribute("id");
        element.classList.add(PAPER_ANCHOR_HOST_CLASS);
        const destination = document.createElement("a");
        destination.id = anchor;
        destination.name = anchor;
        destination.className = PAPER_DESTINATION_CLASS;
        destination.setAttribute("aria-hidden", "true");
        destination.tabIndex = -1;
        element.prepend(destination);
      }
      if (decorative) {
        element.removeAttribute("id");
        element.removeAttribute("href");
        element.removeAttribute("data-preview-target");
        element.removeAttribute("data-paper-anchor");
        element.removeAttribute("aria-labelledby");
        element.removeAttribute("aria-describedby");
      }
    }
    return clone;
  });
}
