import { useLayoutEffect, useRef } from "react";
import { clonePaperContent, type ResumePaperPage as PaperPage } from "./resumePaper";

export default function ResumePaperPage({ page, decorative = false, highlightedTarget }: {
  page: PaperPage; decorative?: boolean; highlightedTarget?: string | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    ref.current?.replaceChildren(...clonePaperContent(page.content, decorative));
  }, [page, decorative]);
  useLayoutEffect(() => {
    if (decorative) return;
    for (const element of ref.current?.querySelectorAll<HTMLElement>("[data-preview-target]") || []) {
      if (element.dataset.previewTarget === highlightedTarget) element.dataset.previewHighlighted = "true";
      else element.removeAttribute("data-preview-highlighted");
    }
  }, [page, highlightedTarget, decorative]);
  return <div className="resume-paper-sheet" aria-hidden={decorative || undefined} inert={decorative || undefined}>
    <div ref={ref} className="resume-paper-flow" />
  </div>;
}
