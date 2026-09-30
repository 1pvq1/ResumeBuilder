import { spawn } from "node:child_process";
import { relative } from "node:path";
import type { ProjectContentStore } from "./ProjectContentStore.ts";

export interface GitRunner { run(args: string[]): Promise<{ code: number; stderr: string }> }

export class SpawnGitRunner implements GitRunner {
  private readonly cwd: string;
  constructor(cwd: string) { this.cwd = cwd; }
  run(args: string[]): Promise<{ code: number; stderr: string }> {
    return new Promise((resolve, reject) => {
      const child = spawn("git", args, { cwd: this.cwd, stdio: ["ignore", "ignore", "pipe"] });
      let stderr = "";
      child.stderr.on("data", (chunk: Buffer) => { stderr += chunk.toString(); });
      child.on("error", reject);
      child.on("close", (code) => resolve({ code: code ?? 1, stderr }));
    });
  }
}

export class GitContentCommitter {
  private readonly store: ProjectContentStore;
  private readonly git: GitRunner;
  private readonly root: string;
  private readonly delayMs: number;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private warning: string | null = null;
  private queue: Promise<unknown> = Promise.resolve();
  constructor(store: ProjectContentStore, git: GitRunner, root: string, delayMs = 60_000) { this.store = store; this.git = git; this.root = root; this.delayMs = delayMs; }
  getWarning() { return this.warning; }
  schedule() {
    if (this.store.getSetting().mode !== "git-tracked") return;
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => { void this.commit(); }, this.delayMs);
  }
  commit() {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    if (this.store.getSetting().mode !== "git-tracked") return Promise.resolve();
    const task = this.queue.then(() => this.performCommit()).catch((error: unknown) => { this.warning = error instanceof Error ? error.message : "Could not commit content."; });
    this.queue = task;
    return task;
  }
  private async performCommit() {
    if (this.store.getSetting().mode !== "git-tracked") return;
    const file = relative(this.root, this.store.dataPath());
    // --only creates a path-specific commit without consuming unrelated staged changes.
    const result = await this.git.run(["add", "-f", "--", file]);
    if (result.code !== 0) { this.warning = result.stderr || "Could not stage content."; return; }
    const commit = await this.git.run(["commit", "--only", "-m", "Update resume builder content", "--", file]);
    this.warning = commit.code === 0 || commit.stderr.includes("nothing to commit") ? null : commit.stderr || "Could not commit content.";
  }
  close() { if (this.timer) clearTimeout(this.timer); }
}
