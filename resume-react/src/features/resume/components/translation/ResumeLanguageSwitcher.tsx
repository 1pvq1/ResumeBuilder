import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LuLanguages, LuRefreshCw } from "react-icons/lu";
import type { ResumeDocument, ResumeLocale, ResumeTemplateId } from "../../../../domain/resume/model";
import { useResumeModule } from "../../routes/resumeModule.context";
import "./resume-language.component.css";

type Source = { kind: "template"; templateId: ResumeTemplateId } | { kind: "document"; document: ResumeDocument };
type Surface = "viewer" | "editor" | "print";

function documentHref(id: string, surface: Surface) {
  return `/resume/my/${id}${surface === "viewer" ? "" : `/${surface === "editor" ? "edit" : "print"}`}`;
}

export default function ResumeLanguageSwitcher({ source, surface, beforeLeave }: {
  source: Source;
  surface: Surface;
  beforeLeave?: () => void | Promise<void>;
}) {
  const module = useResumeModule();
  const navigate = useNavigate();
  const location = useLocation();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const requestRef = useRef<AbortController | null>(null);
  useEffect(() => () => requestRef.current?.abort(), []);
  const locale: ResumeLocale = source.kind === "template" ? "en" : source.document.locale;
  const targetLocale: ResumeLocale = locale === "en" ? "zh" : "en";
  const groupId = source.kind === "document" ? source.document.translationGroupId : null;
  const sibling = useMemo(() => groupId
    ? module.documents.list().find((document) => document.translationGroupId === groupId && document.locale === targetLocale)
    : undefined, [groupId, module, targetLocale]);
  const canRefresh = sibling && Object.keys(sibling.translationBaseline).length > 0;
  const notice = (location.state as { translationNotice?: unknown } | null)?.translationNotice;

  async function translate() {
    if (busy) return;
    setBusy(true);
    setError(null);
    const controller = new AbortController();
    requestRef.current = controller;
    try {
      await beforeLeave?.();
      const result = source.kind === "template"
        ? await module.translation.translateTemplate(source.templateId, controller.signal)
        : await module.translation.translateDocument(source.document.id, targetLocale, controller.signal);
      const preserved = result.preservedSections;
      navigate(documentHref(result.document.id, surface), {
        state: { translationNotice: preserved.length
          ? `Translation updated. Preserved edited sections: ${preserved.join(", ")}.`
          : "Translation ready. Review the text before sharing." },
      });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Translation failed. Please try again.");
    } finally {
      if (requestRef.current === controller) requestRef.current = null;
      setBusy(false);
    }
  }

  async function switchToSibling() {
    if (!sibling) return;
    try {
      await beforeLeave?.();
      navigate(documentHref(sibling.id, surface));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save the current resume.");
    }
  }

  const compact = surface === "editor";
  const targetName = targetLocale === "en" ? "English" : "Chinese";

  return <div className={compact ? "resume-language resume-language--compact" : "resume-language"} aria-label="Resume language">
    <div className="resume-language__buttons" role="group" aria-label="Resume language versions">
      <span className="c-button c-button--primary resume-language__current" aria-current="true" aria-label={`Current language: ${locale === "en" ? "English" : "Chinese"}`} data-tooltip={`Current language: ${locale === "en" ? "English" : "Chinese"}`}>{compact ? locale === "en" ? "EN" : "中" : locale === "en" ? "English" : "中文"}</span>
      {sibling ? <button type="button" className="c-button c-button--secondary" aria-label={targetLocale === "en" ? "English" : "中文"} data-tooltip={compact ? `Switch to ${targetName}` : undefined} disabled={busy} onClick={() => void switchToSibling()}>{compact ? targetLocale === "en" ? "EN" : "中" : targetLocale === "en" ? "English" : "中文"}</button> : null}
      {!sibling ? <button type="button" className="c-button c-button--secondary" aria-label={`Translate to ${targetName}`} data-tooltip={compact ? `Translate to ${targetName}` : undefined} disabled={busy} onClick={translate}>{compact ? <LuLanguages aria-hidden="true" /> : busy ? "Translating…" : `Translate to ${targetName}`}</button> : null}
    </div>
    {canRefresh ? <button type="button" className="c-button c-button--ghost" aria-label={`Refresh ${targetName}`} data-tooltip={compact ? `Refresh ${targetName}` : undefined} disabled={busy} onClick={translate}>{compact ? <LuRefreshCw aria-hidden="true" /> : busy ? "Refreshing…" : `Refresh ${targetName}`}</button> : null}
    {busy ? <span className="resume-language__status" role="status">Translating resume text…</span> : null}
    {error ? <span className="resume-language__status" role="alert">{error}</span> : null}
    {typeof notice === "string" ? <span className="resume-language__status" role="status">{notice}</span> : null}
  </div>;
}
