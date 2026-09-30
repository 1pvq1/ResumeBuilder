import { useEffect, useRef, useState } from "react";
import { useAppPreferences } from "../../../../app/preferences/AppPreferencesProvider";
import type { ResumeDocument } from "../../../../domain/resume/model";
import type { ResumePdfAppearanceSnapshot } from "../../../../domain/resume/pdf";
import { useResumeModule } from "../../routes/resumeModule.context";

type DownloadState = "checking" | "available" | "downloading" | "unavailable";

export default function ResumePdfDownloadButton({ document }: { document: ResumeDocument }) {
  const module = useResumeModule();
  const { themeId, mode, darkness, cyberpunk } = useAppPreferences();
  const [state, setState] = useState<DownloadState>("checking");
  const [message, setMessage] = useState("");
  const downloadControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    module.pdf.getAvailability(controller.signal).then((status) => {
      if (status.available) {
        setState("available");
        setMessage("");
      } else {
        setState("unavailable");
        setMessage(status.message || "PDF download is unavailable. Use Print instead.");
      }
    }).catch((error: unknown) => {
      if (controller.signal.aborted) return;
      setState("unavailable");
      setMessage(error instanceof Error ? error.message : "PDF download is unavailable. Use Print instead.");
    });
    return () => controller.abort();
  }, [module]);

  useEffect(() => () => downloadControllerRef.current?.abort(), []);

  async function download() {
    if (state !== "available" || downloadControllerRef.current) return;
    setState("downloading");
    setMessage("");
    const controller = new AbortController();
    downloadControllerRef.current = controller;
    try {
      const preferences: ResumePdfAppearanceSnapshot = {
        themeId,
        mode,
        darkness,
        cyberpunk: { ...cyberpunk },
      };
      await module.pdf.download({ schemaVersion: 7, document, preferences }, controller.signal);
      if (!controller.signal.aborted) setState("available");
    } catch (error) {
      if (controller.signal.aborted) return;
      setState("available");
      setMessage(error instanceof Error ? error.message : "PDF export failed. Use Print instead.");
    } finally {
      if (downloadControllerRef.current === controller) downloadControllerRef.current = null;
    }
  }

  const label = state === "checking"
    ? "Checking PDF…"
    : state === "downloading"
      ? "Preparing PDF…"
      : state === "unavailable"
        ? "Download unavailable"
        : "Download PDF";

  return <div className="resume-paper-download">
    <button
      type="button"
      className="c-button c-button--primary"
      disabled={state !== "available"}
      title={message || "Download a PDF with working section links"}
      onClick={() => void download()}
    >
      {label}
    </button>
    {message ? <span className="resume-paper-download__message" role={state === "unavailable" ? "status" : "alert"}>{message}</span> : null}
  </div>;
}
