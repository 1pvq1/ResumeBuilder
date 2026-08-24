import { createContext } from "react";

export type ResumeEditorPreviewContextValue = {
  activePreviewTargetId: string | null;
  activatePreviewTarget: (targetId: string | null) => void;
  clearPreviewTarget: (delayMs?: number) => void;
};

export const ResumeEditorPreviewContext = createContext<ResumeEditorPreviewContextValue | null>(null);
