import { useContext, type FocusEventHandler } from "react";
import { ResumeEditorPreviewContext } from "./resumeEditorPreview.context";

export function useResumeEditorPreviewField(previewTargetId?: string) {
  const context = useContext(ResumeEditorPreviewContext);

  if (!context || !previewTargetId) {
    return { onFocus: undefined, onBlur: undefined } as const;
  }

  const onFocus: FocusEventHandler<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> = () => {
    context.activatePreviewTarget(previewTargetId);
  };
  const onBlur: FocusEventHandler<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> = () => {
    context.clearPreviewTarget();
  };

  return { onFocus, onBlur } as const;
}
