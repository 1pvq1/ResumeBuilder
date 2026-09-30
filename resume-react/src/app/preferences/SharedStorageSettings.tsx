import { useEffect, useState } from "react";

type StorageSetting = { mode: "private" | "git-tracked"; directory: string };
type SettingsResponse = { setting: StorageSetting; commitWarning: string | null; error?: string };

export function SharedStorageSettings() {
  const [setting, setSetting] = useState<StorageSetting>({ mode: "private", directory: ".resume-builder-data" });
  const [draft, setDraft] = useState<StorageSetting>(setting);
  const [warning, setWarning] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { void fetch("/api/content/settings").then((response) => response.json()).then((data: SettingsResponse) => { setSetting(data.setting); setDraft(data.setting); setWarning(data.commitWarning); }).catch((error: unknown) => setMessage(String(error))); }, []);
  async function save() {
    setBusy(true); setMessage(null);
    try {
      const response = await fetch("/api/content/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ setting: draft }) });
      const result = await response.json() as SettingsResponse;
      if (!response.ok) throw new Error(result.error ?? "Could not change storage directory.");
      setSetting(result.setting); setDraft(result.setting); setMessage("Content was copied and verified. The previous copy remains available.");
    } catch (error) { setMessage((error as Error).message); }
    finally { setBusy(false); }
  }
  async function retryCommit() {
    const response = await fetch("/api/content/commit", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
    const result = await response.json() as { warning: string | null };
    setWarning(result.warning);
  }
  return <section className="pg-platform-shell__settings-group" aria-label="Shared content storage">
    <h4>Shared content storage</h4>
    <p>Edited content is saved by the local server and shared by browsers on this computer.</p>
    <label>Storage mode <select value={draft.mode} onChange={(event) => setDraft({ ...draft, mode: event.target.value as StorageSetting["mode"] })}><option value="private">Private</option><option value="git-tracked">Git-tracked (local commits)</option></select></label>
    <label>Project directory <input value={draft.directory} onChange={(event) => setDraft({ ...draft, directory: event.target.value })} aria-describedby="storage-directory-help" /></label>
    <p id="storage-directory-help">Choose a directory inside this project. The default is .resume-builder-data.</p>
    <button type="button" className="c-button c-button--primary" disabled={busy || (draft.mode === setting.mode && draft.directory === setting.directory)} onClick={() => void save()}>{busy ? "Moving content…" : "Save storage setting"}</button>
    {message ? <p role="status">{message}</p> : null}
    {warning ? <p role="alert">Content is saved, but the Git commit failed: {warning} <button type="button" onClick={() => void retryCommit()}>Retry commit</button></p> : null}
  </section>;
}
