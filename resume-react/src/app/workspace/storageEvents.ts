export type WorkspaceStorageTopic =
  | "resume-documents"
  | "blog-posts"
  | "portfolio-drafts"
  | "showcase-drafts"
  | "content-sync";

export const WORKSPACE_STORAGE_EVENT = "platform-workspace:storage";

export function dispatchWorkspaceStorageEvent(topic: WorkspaceStorageTopic) {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(new CustomEvent<WorkspaceStorageTopic>(WORKSPACE_STORAGE_EVENT, { detail: topic }));
}
