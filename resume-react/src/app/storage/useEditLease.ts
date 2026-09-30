import { useCallback, useEffect, useRef, useState } from "react";
import { getSharedContentClient } from "./SharedContentClient";
import { registerEditLease, unregisterEditLease } from "./editLeaseRegistry";

type Lease = { resource: string; clientId: string; browser: string; token: string; expiresAt: number };
type Acquire = { granted: true; lease: Lease } | { granted: false; owner: { clientId: string; browser: string } };
type BrowserChoice = { id: string; name: string };

export function browserName() {
  const agent = navigator.userAgent;
  return /Firefox/i.test(agent) ? "Firefox" : /Edg\//i.test(agent) ? "Microsoft Edge" : /Chrome/i.test(agent) ? "Chrome" : /Safari/i.test(agent) ? "Safari" : "Another browser";
}
async function post<T>(path: string, body: Record<string, unknown>): Promise<T> {
  const response = await fetch(`/api/edit/${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const payload = await response.json() as T & { error?: string };
  if (!response.ok) throw new Error(payload.error ?? `Edit lease failed (${response.status}).`);
  return payload;
}

export function useEditLease(resource: string, flush: () => Promise<void>, onRegain: () => void) {
  const clientIdRef = useRef<string | null>(null);
  if (!clientIdRef.current) clientIdRef.current = crypto.randomUUID();
  const clientId = clientIdRef.current;
  const [lease, setLease] = useState<Lease | null>(null);
  const [otherBrowser, setOtherBrowser] = useState<string | null>(null);
  const [browsers, setBrowsers] = useState<BrowserChoice[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const leaseRef = useRef<Lease | null>(null);
  const flushRef = useRef(flush);
  const regainRef = useRef(onRegain);
  flushRef.current = flush;
  regainRef.current = onRegain;

  const acquire = useCallback(async (handoffToken?: string) => {
    const result = await post<Acquire>("acquire", { resource, clientId, browser: browserName(), handoffToken });
    if (result.granted) {
      if (handoffToken) {
        try { await getSharedContentClient()?.reload(); }
        catch (error) { await post("release", { resource, clientId, token: result.lease.token }); throw error; }
      }
      leaseRef.current = result.lease;
      registerEditLease({ resource, clientId, token: result.lease.token });
      setLease(result.lease);
      setOtherBrowser(null);
      return true;
    }
    setOtherBrowser(result.owner.browser);
    return false;
  }, [clientId, resource]);

  useEffect(() => {
    let disposed = false;
    const handoffToken = new URLSearchParams(location.hash.slice(1)).get("handoff") ?? undefined;
    if (handoffToken) history.replaceState(null, "", location.pathname + location.search);
    void (async () => {
      try {
        const response = await fetch("/api/edit/browsers");
        if (response.ok) setBrowsers((await response.json() as { browsers: BrowserChoice[] }).browsers);
        const granted = await acquire(handoffToken);
        if (!granted && !handoffToken) {
          const result = await post<{ available: boolean; token?: string }>("takeover", { resource, clientId, browser: browserName() });
          if (result.available) { await acquire(); return; }
          let claimed = false;
          for (let attempt = 0; attempt < 30 && !disposed; attempt += 1) {
            await new Promise((resolve) => setTimeout(resolve, 500));
            const status = await post<{ approved: boolean; expired?: boolean }>("status", { resource, clientId, handoffToken: result.token });
            if (status.approved) { claimed = await acquire(result.token); break; }
            if (status.expired) break;
          }
          if (!claimed && !disposed) setError("The other browser did not complete the handoff. Close its editor or try again.");
        } else if (!granted && handoffToken) {
          setError("The handoff link expired. Open this editor from the current browser again.");
        }
      } catch (cause) { if (!disposed) setError((cause as Error).message); }
    })();

    const events = new EventSource("/api/content/events");
    events.onmessage = (event) => {
      let change: { type: string; resource?: string; owner?: string | null; browser?: string | null; previousOwner?: string; token?: string };
      try { change = JSON.parse(event.data); } catch { return; }
      if (change.resource !== resource) return;
      if (change.type === "takeover-request" && change.owner === clientId && leaseRef.current && change.token) {
        const held = leaseRef.current;
        void flushRef.current().then(() => post("approve", { resource, clientId, token: held.token, handoffToken: change.token })).catch((cause) => setError((cause as Error).message));
      }
      if (change.type === "lease") {
        if (change.owner && change.owner !== clientId) {
          leaseRef.current = null;
          unregisterEditLease(resource);
          setLease(null);
          setOtherBrowser(change.browser ?? "another browser");
        } else if (!change.owner && !leaseRef.current) {
          void getSharedContentClient()?.flush().then(() => acquire()).then((granted) => { if (granted) regainRef.current(); }).catch((cause) => setError((cause as Error).message));
        }
      }
    };
    const renew = setInterval(() => {
      const current = leaseRef.current;
      if (!current) return;
      void post("renew", { resource, clientId, token: current.token }).catch(() => {
        leaseRef.current = null;
        unregisterEditLease(resource);
        setLease(null);
        void acquire().then((granted) => { if (granted) { setError(null); return; } setError("The server restarted while another browser opened this editor."); }).catch((cause) => setError((cause as Error).message));
      });
    }, 5_000);
    const release = () => {
      const current = leaseRef.current;
      if (!current) return;
      navigator.sendBeacon("/api/edit/release", new Blob([JSON.stringify({ resource, clientId, token: current.token })], { type: "text/plain" }));
      leaseRef.current = null;
      unregisterEditLease(resource);
    };
    window.addEventListener("pagehide", release);
    return () => { disposed = true; events.close(); clearInterval(renew); window.removeEventListener("pagehide", release); release(); };
  }, [clientId, resource, acquire]);

  const openInBrowser = useCallback(async (browserId: string) => {
    const current = leaseRef.current;
    if (!current || busy) return;
    setBusy(true); setError(null);
    try {
      await flushRef.current();
      await post("launch", { resource, clientId, token: current.token, browserId, route: location.pathname });
    } catch (cause) { setError((cause as Error).message); }
    finally { setBusy(false); }
  }, [busy, clientId, resource]);

  return { canEdit: !!lease, otherBrowser, browsers, error, busy, openInBrowser };
}
