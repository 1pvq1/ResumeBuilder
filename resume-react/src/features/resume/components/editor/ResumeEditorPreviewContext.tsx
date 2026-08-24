import type { ReactNode } from "react";
import { ResumeEditorPreviewContext, type ResumeEditorPreviewContextValue } from "./resumeEditorPreview.context";

export function ResumeEditorPreviewProvider({
  value,
  children,
}: {
  value: ResumeEditorPreviewContextValue;
  children: ReactNode;
}) {
  return (
    <ResumeEditorPreviewContext.Provider value={value}>
      {children}
    </ResumeEditorPreviewContext.Provider>
  );
}
