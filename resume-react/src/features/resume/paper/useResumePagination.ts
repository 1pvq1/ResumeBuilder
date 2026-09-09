import { useEffect, useRef, useState } from "react";
import type { RenderableResume } from "../mappers/resumeRender.mapper";
import { paginateResume } from "./paginateResume";
import type { ResumePaperPage } from "./resumePaper";

export function useResumePagination(resume: RenderableResume) {
  const revisionKey = JSON.stringify(resume);
  const sourceRef = useRef<HTMLDivElement>(null);
  const measuringRef = useRef<HTMLDivElement>(null);
  const [result, setResult] = useState<{ revisionKey: string; pages: ResumePaperPage[]; ready: boolean; error: string | null }>({ revisionKey, pages: [], ready: false, error: null });

  useEffect(() => {
    const source = sourceRef.current;
    const host = measuringRef.current;
    if (!source || !host) return;
    let generation = 0;
    let frame = 0;
    let disposed = false;
    const pendingImages = new Set<() => void>();

    async function prepare(revision: number) {
      await document.fonts.ready;
      await Promise.all(Array.from(source!.querySelectorAll("img")).map(async (img) => {
        if (!img.complete) await new Promise<void>((resolve) => {
          const done = () => { img.removeEventListener("load", done); img.removeEventListener("error", done); pendingImages.delete(done); resolve(); };
          pendingImages.add(done);
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
        });
        if (img.naturalWidth) await img.decode().catch(() => undefined);
      }));
      if (disposed || revision !== generation) return;
      try {
        for (const element of source!.querySelectorAll<HTMLElement>("[id]")) {
          element.dataset.paperAnchor = element.id;
          element.removeAttribute("id");
        }
        const pages = paginateResume(source!, host!);
        if (!disposed && revision === generation) setResult({ revisionKey, pages, ready: true, error: null });
      } catch (error) {
        if (!disposed && revision === generation) setResult((previous) => ({ ...previous, revisionKey, ready: false, error: error instanceof Error ? error.message : "Unable to prepare pages." }));
      }
    }

    function schedule() {
      const revision = ++generation;
      cancelAnimationFrame(frame);
      setResult((previous) => ({ ...previous, ready: false, error: null }));
      frame = requestAnimationFrame(() => { void prepare(revision); });
    }
    const sourceObserver = new MutationObserver(schedule);
    sourceObserver.observe(source, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["src", "class", "style"] });
    const themeObserver = new MutationObserver(schedule);
    let ancestor = source.parentElement;
    while (ancestor) {
      if (ancestor.classList.contains("theme-scope")) themeObserver.observe(ancestor, { attributes: true });
      ancestor = ancestor.parentElement;
    }
    document.fonts.addEventListener("loadingdone", schedule);
    schedule();
    return () => {
      disposed = true; generation++; cancelAnimationFrame(frame);
      sourceObserver.disconnect(); themeObserver.disconnect();
      document.fonts.removeEventListener("loadingdone", schedule);
      pendingImages.forEach((done) => done());
    };
  }, [revisionKey]);

  return { sourceRef, measuringRef, pages: result.pages, ready: result.ready && result.revisionKey === revisionKey, error: result.error };
}
