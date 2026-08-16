import { useCallback, type RefObject } from "react";

export interface SplitViewportRefs {
  formViewportRef: RefObject<HTMLDivElement | null>;
  previewViewportRef: RefObject<HTMLDivElement | null>;
}

function getSplitViewportBounds(refs: SplitViewportRefs) {
  const formViewport = refs.formViewportRef.current;
  const previewViewport = refs.previewViewportRef.current;
  if (!formViewport || !previewViewport) return null;
  return { left: formViewport.getBoundingClientRect().left, right: previewViewport.getBoundingClientRect().right };
}

function clampSplitPaneRatio(value: number) {
  return Math.min(68, Math.max(42, Math.round(value)));
}

export { clampSplitPaneRatio };

export function useSplitPaneResize({ enabled, refs, setSplitPaneRatio }: { enabled: boolean; refs: SplitViewportRefs; setSplitPaneRatio: (ratio: number) => void }) {
  return useCallback((event: React.PointerEvent<HTMLButtonElement>) => {
    const bounds = getSplitViewportBounds(refs);
    if (!enabled || !bounds) return;
    event.preventDefault();
    const previousUserSelect = document.body.style.userSelect;
    document.body.style.userSelect = "none";
    const handlePointerMove = (moveEvent: PointerEvent) => {
      const width = Math.max(bounds.right - bounds.left, 1);
      setSplitPaneRatio(clampSplitPaneRatio(((moveEvent.clientX - bounds.left) / width) * 100));
    };
    const handlePointerUp = () => {
      document.body.style.userSelect = previousUserSelect;
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  }, [enabled, refs, setSplitPaneRatio]);
}
