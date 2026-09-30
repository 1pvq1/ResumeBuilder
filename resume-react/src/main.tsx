// src/main.tsx
import { createRoot } from 'react-dom/client';
import "./shared/styles/entries/core.entry.css";
import "./shared/styles/entries/themes.entry.css";
import App from "./app/App";
import { startSharedContentClient } from "./app/storage/SharedContentClient";
import { SharedMigrationNotice } from "./app/storage/SharedMigrationNotice";

const root = createRoot(document.getElementById('root')!);
startSharedContentClient().then((client) => {
  if (import.meta.env.DEV && (/^\/blog\/manage\/[^/]+\/edit$/.test(location.pathname) || new URLSearchParams(location.hash.slice(1)).has("handoff"))) {
    try {
      const key = "platform-preferences:v2";
      const preferences = JSON.parse(localStorage.getItem(key) ?? "{}") as Record<string, unknown>;
      localStorage.setItem(key, JSON.stringify({ ...preferences, appMode: "edit" }));
    } catch { /* A malformed local preference should not block the editor. */ }
  }
  root.render(<><SharedMigrationNotice client={client} /><App /></>);
}).catch((error: unknown) => {
  root.render(<main style={{ padding: 32 }}><h1>Shared storage is unavailable</h1><p>Start the local Node server and reload this page.</p><pre>{String(error)}</pre></main>);
});
