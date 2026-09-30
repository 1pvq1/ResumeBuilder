import { useEffect, useState } from "react";
import type { SharedContentClient } from "./SharedContentClient";

export function SharedMigrationNotice({ client }: { client: SharedContentClient }) {
  const [warning, setWarning] = useState(client.getMigrationWarning());
  useEffect(() => {
    const update = (event: Event) => setWarning((event as CustomEvent<string | null>).detail);
    window.addEventListener("shared-content-migration-status", update);
    return () => window.removeEventListener("shared-content-migration-status", update);
  }, []);
  if (!warning) return null;
  return <div role="alert" style={{ padding: "0.75rem 1rem", background: "#513513", color: "#fff" }}>
    Legacy content migration is waiting for another browser to finish editing. {warning}
    <button type="button" onClick={() => void client.retryMigration()} style={{ marginLeft: "0.75rem" }}>Retry migration</button>
  </div>;
}
