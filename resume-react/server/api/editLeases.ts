import { randomUUID } from "node:crypto";
import { spawn } from "node:child_process";
import { stat } from "node:fs/promises";
import type { IncomingMessage, ServerResponse } from "node:http";
import { ContentEvents, isApprovedLocalRequest, json, readJson } from "./contentStore.ts";
import type { GitContentCommitter } from "../storage/GitContentCommitter.ts";

interface Lease { resource: string; clientId: string; browser: string; token: string; expiresAt: number; previous?: { clientId: string; browser: string } }
interface Transfer { resource: string; from: string; to?: string; browser?: string; token: string; expiresAt: number; approved: boolean }
export interface BrowserLauncher { available(): Promise<Array<{ id: string; name: string }>>; launch(browserId: string, url: string): Promise<void> }

const browsers = {
  firefox: { name: "Firefox", bundle: "org.mozilla.firefox", paths: ["/Applications/Firefox.app"] },
  chrome: { name: "Chrome", bundle: "com.google.Chrome", paths: ["/Applications/Google Chrome.app"] },
  edge: { name: "Microsoft Edge", bundle: "com.microsoft.edgemac", paths: ["/Applications/Microsoft Edge.app"] },
  safari: { name: "Safari", bundle: "com.apple.Safari", paths: ["/Applications/Safari.app", "/System/Applications/Safari.app"] },
} as const;

export class MacBrowserLauncher implements BrowserLauncher {
  private readonly probe: typeof stat;
  private readonly processSpawner: typeof spawn;
  constructor(probe: typeof stat, processSpawner: typeof spawn) { this.probe = probe; this.processSpawner = processSpawner; }
  async available() {
    const entries = await Promise.all(Object.entries(browsers).map(async ([id, browser]) => ({ id, name: browser.name, installed: (await Promise.all(browser.paths.map((path) => this.probe(path).then(() => true).catch(() => false)))).some(Boolean) })));
    return entries.filter((entry) => entry.installed).map(({ id, name }) => ({ id, name }));
  }
  async launch(browserId: string, url: string): Promise<void> {
    const browser = browsers[browserId as keyof typeof browsers];
    if (!browser) throw new Error("Unsupported browser.");
    await new Promise<void>((resolve, reject) => {
      const child = this.processSpawner("/usr/bin/open", ["-b", browser.bundle, url], { stdio: "ignore" });
      child.on("error", reject);
      child.on("close", (code) => code === 0 ? resolve() : reject(new Error(`${browser.name} could not be opened.`)));
    });
  }
}

export class EditLeaseService {
  private readonly sweep: ReturnType<typeof setInterval>;
  private readonly events: ContentEvents;
  private readonly clock: () => number;
  private readonly committer: GitContentCommitter;
  private readonly ttlMs: number;
  private readonly leases = new Map<string, Lease>();
  private readonly transfers = new Map<string, Transfer>();
  constructor(events: ContentEvents, clock: () => number, committer: GitContentCommitter, ttlMs = 20_000) {
    this.events = events; this.clock = clock; this.committer = committer; this.ttlMs = ttlMs;
    this.sweep = setInterval(() => { for (const resource of this.leases.keys()) this.expire(resource); }, 2_000);
    this.sweep.unref();
  }
  close() { clearInterval(this.sweep); }
  get(resource: string) { this.expire(resource); return this.leases.get(resource) ?? null; }
  acquire(resource: string, clientId: string, browser: string, handoffToken?: string) {
    const existing = this.get(resource);
    const transfer = handoffToken ? this.transfers.get(handoffToken) : undefined;
    if (transfer && transfer.resource === resource && transfer.expiresAt > this.clock() && transfer.approved && existing?.clientId === transfer.from) {
      this.transfers.delete(handoffToken!);
      const lease = this.makeLease(resource, clientId, browser, { clientId: existing.clientId, browser: existing.browser });
      this.leases.set(resource, lease);
      this.events.publish({ type: "lease", resource, owner: clientId, browser, previousOwner: existing.clientId });
      void this.committer.commit();
      return { granted: true, lease };
    }
    if (existing && existing.clientId !== clientId) return { granted: false, owner: { clientId: existing.clientId, browser: existing.browser } };
    const lease = existing ?? this.makeLease(resource, clientId, browser);
    lease.expiresAt = this.clock() + this.ttlMs;
    this.leases.set(resource, lease);
    return { granted: true, lease };
  }
  renew(resource: string, clientId: string, token: string) {
    const lease = this.get(resource);
    if (!lease || lease.clientId !== clientId || lease.token !== token) return false;
    lease.expiresAt = this.clock() + this.ttlMs;
    return true;
  }
  release(resource: string, clientId: string, token: string) {
    const lease = this.get(resource);
    if (!lease || lease.clientId !== clientId || lease.token !== token) return false;
    this.leases.delete(resource);
    this.events.publish({ type: "lease", resource, owner: null, browser: null, previousOwner: clientId });
    void this.committer.commit();
    return true;
  }
  owns(resource: string, clientId: string, token: string) {
    const lease = this.get(resource);
    return !!lease && lease.clientId === clientId && lease.token === token;
  }
  beginTransfer(resource: string, clientId: string, token: string, browser?: string) {
    if (!this.owns(resource, clientId, token)) throw new Error("The edit lease is no longer held.");
    const handoffToken = randomUUID();
    this.transfers.set(handoffToken, { resource, from: clientId, browser, token: handoffToken, expiresAt: this.clock() + 30_000, approved: true });
    return handoffToken;
  }
  requestTakeover(resource: string, clientId: string, browser: string) {
    const lease = this.get(resource);
    if (!lease) return { available: true };
    const token = randomUUID();
    this.transfers.set(token, { resource, from: lease.clientId, to: clientId, browser, token, expiresAt: this.clock() + 30_000, approved: false });
    this.events.publish({ type: "takeover-request", resource, owner: lease.clientId, requester: clientId, browser, token });
    return { available: false, token };
  }
  approveTakeover(token: string, clientId: string, leaseToken: string) {
    const transfer = this.transfers.get(token);
    if (!transfer || transfer.from !== clientId || !this.owns(transfer.resource, clientId, leaseToken) || transfer.expiresAt <= this.clock()) return false;
    transfer.approved = true;
    return true;
  }
  transferStatus(token: string) { const transfer = this.transfers.get(token); return transfer && transfer.expiresAt > this.clock() ? { approved: transfer.approved } : { approved: false, expired: true }; }
  private makeLease(resource: string, clientId: string, browser: string, previous?: Lease["previous"]): Lease { return { resource, clientId, browser, token: randomUUID(), expiresAt: this.clock() + this.ttlMs, previous }; }
  private expire(resource: string) {
    const lease = this.leases.get(resource);
    if (lease && lease.expiresAt <= this.clock()) { this.leases.delete(resource); this.events.publish({ type: "lease", resource, owner: null, browser: null, previousOwner: lease.clientId }); }
  }
}

export class EditLeaseHandler {
  private readonly leases: EditLeaseService;
  private readonly launcher: BrowserLauncher;
  private readonly baseUrl: string;
  private readonly approvedOrigins: ReadonlySet<string>;
  constructor(leases: EditLeaseService, launcher: BrowserLauncher, baseUrl: string, approvedOrigins: ReadonlySet<string>) { this.leases = leases; this.launcher = launcher; this.baseUrl = baseUrl; this.approvedOrigins = approvedOrigins; }
  async handle(request: IncomingMessage, response: ServerResponse, path: string) {
    if (!isApprovedLocalRequest(request, request.method !== "GET", this.approvedOrigins)) { json(response, 403, { error: "Local application origin required." }); return; }
    if (path === "/api/edit/browsers" && request.method === "GET") { json(response, 200, { browsers: await this.launcher.available() }); return; }
    try {
      const body = await readJson<Record<string, unknown>>(request);
      const resource = body.resource;
      if (typeof resource !== "string" || !/^(resume|blog|portfolio|showcase|home|identity|sources):[a-z0-9_-]{1,120}$/i.test(resource)) throw new Error("Invalid resource.");
      if (typeof body.clientId !== "string" || !/^[a-f0-9-]{36}$/i.test(body.clientId)) throw new Error("Invalid editor session.");
      const clientId = body.clientId;
      const token = typeof body.token === "string" ? body.token : "";
      const browser = typeof body.browser === "string" ? body.browser.slice(0, 60) : "Another browser";
      const handoffToken = typeof body.handoffToken === "string" ? body.handoffToken : undefined;
      if (path === "/api/edit/acquire") { json(response, 200, this.leases.acquire(resource, clientId, browser, handoffToken)); return; }
      if (path === "/api/edit/renew") { json(response, this.leases.renew(resource, clientId, token) ? 200 : 409, {}); return; }
      if (path === "/api/edit/release") { json(response, this.leases.release(resource, clientId, token) ? 200 : 409, {}); return; }
      if (path === "/api/edit/takeover") { json(response, 200, this.leases.requestTakeover(resource, clientId, browser)); return; }
      if (path === "/api/edit/approve") { json(response, handoffToken && this.leases.approveTakeover(handoffToken, clientId, token) ? 200 : 409, {}); return; }
      if (path === "/api/edit/status") { json(response, 200, this.leases.transferStatus(handoffToken ?? "")); return; }
      if (path === "/api/edit/launch") {
        if (typeof body.browserId !== "string" || !(await this.launcher.available()).some((choice) => choice.id === body.browserId)) throw new Error("Unsupported browser.");
        const transferToken = this.leases.beginTransfer(resource, clientId, token, body.browserId);
        const route = body.route;
        if (typeof route !== "string" || !/^\/(resume\/my\/[^/?#]+\/edit|blog\/manage\/[^/?#]+\/edit|portfolio\/[^/?#]+\/edit|showcase\/[^/?#]+\/edit)$/.test(route)) throw new Error("Unsupported editor route.");
        const url = new URL(route, request.headers.origin ?? this.baseUrl);
        url.hash = `handoff=${encodeURIComponent(transferToken)}`;
        await this.launcher.launch(body.browserId, url.toString());
        json(response, 200, { launched: true }); return;
      }
      json(response, 404, { error: "Unknown lease endpoint." });
    } catch (error) { json(response, 400, { error: (error as Error).message }); }
  }
}
