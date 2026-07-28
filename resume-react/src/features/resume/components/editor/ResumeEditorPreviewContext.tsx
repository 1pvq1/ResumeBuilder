import { createContext, useContext, type FocusEventHandler, type ReactNode } from "react";

type ResumeEditorPreviewContextValue = {
  activePreviewTargetId: string | null;
  activatePreviewTarget: (targetId: string | null) => void;
  clearPreviewTarget: (delayMs?: number) => void;
};

const ResumeEditorPreviewContext = createContext<ResumeEditorPreviewContextValue | null>(null);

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

export function useResumeEditorPreviewField(previewTargetId?: string) {
  const context = useContext(ResumeEditorPreviewContext);

  if (!context || !previewTargetId) {
    return {
      onFocus: undefined,
      onBlur: undefined,
    } as const;
  }

  const onFocus: FocusEventHandler<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> = () => {
    context.activatePreviewTarget(previewTargetId);
  };

  const onBlur: FocusEventHandler<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> = () => {
    context.clearPreviewTarget();
  };

  return { onFocus, onBlur } as const;
}
