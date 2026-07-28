import { useEffect, useRef, useState } from "react";

export function calculateBoundaryAwareScrollTarget(sourceScrollTop: number, sourceMax: number, targetMax: number) {
  if (sourceMax <= 0 || targetMax <= 0) return 0;
  if (sourceMax > targetMax) return Math.max(0, Math.min(targetMax, sourceScrollTop - (sourceMax - targetMax)));
  return Math.max(0, Math.min(targetMax, (sourceScrollTop / sourceMax) * targetMax));
}

export function useSplitScrollSync({ enabled, resetKey }: { enabled: boolean; resetKey: string | undefined }) {
  const formViewportRef = useRef<HTMLDivElement | null>(null);
  const previewViewportRef = useRef<HTMLDivElement | null>(null);
  const [syncSourceLabel, setSyncSourceLabel] = useState<"editor" | "preview">("editor");

  useEffect(() => {
    if (!enabled) return;
    const formViewport = formViewportRef.current;
    const previewViewport = previewViewportRef.current;
    if (!formViewport || !previewViewport) return;

    let activeSource: "form" | "preview" | null = null;
    let releaseFrame = 0;
    const syncScroll = (source: HTMLDivElement, target: HTMLDivElement, sourceId: "form" | "preview") => {
      if (activeSource && activeSource !== sourceId) return;
      activeSource = sourceId;
      setSyncSourceLabel(sourceId === "form" ? "editor" : "preview");
      target.scrollTop = calculateBoundaryAwareScrollTarget(
        source.scrollTop,
        Math.max(source.scrollHeight - source.clientHeight, 1),
        Math.max(target.scrollHeight - target.clientHeight, 0),
      );
      cancelAnimationFrame(releaseFrame);
      releaseFrame = window.requestAnimationFrame(() => { activeSource = null; });
    };
    const handleFormScroll = () => syncScroll(formViewport, previewViewport, "form");
    const handlePreviewScroll = () => syncScroll(previewViewport, formViewport, "preview");
    handleFormScroll();
    formViewport.addEventListener("scroll", handleFormScroll, { passive: true });
    previewViewport.addEventListener("scroll", handlePreviewScroll, { passive: true });
    return () => {
      cancelAnimationFrame(releaseFrame);
      formViewport.removeEventListener("scroll", handleFormScroll);
      previewViewport.removeEventListener("scroll", handlePreviewScroll);
    };
  }, [enabled]);

  useEffect(() => {
    if (!resetKey) return;
    if (formViewportRef.current) formViewportRef.current.scrollTop = 0;
    if (previewViewportRef.current) previewViewportRef.current.scrollTop = 0;
  }, [resetKey]);

  return { formViewportRef, previewViewportRef, syncSourceLabel } as const;
}

export type SplitViewportRefs = Pick<ReturnType<typeof useSplitScrollSync>, "formViewportRef" | "previewViewportRef">;

export function getSplitViewportBounds(refs: SplitViewportRefs) {
  const formViewport = refs.formViewportRef.current;
  const previewViewport = refs.previewViewportRef.current;
  if (!formViewport || !previewViewport) return null;
  return { left: formViewport.getBoundingClientRect().left, right: previewViewport.getBoundingClientRect().right };
}
