import { StorageValidationError } from "./storageErrors.ts";

function object(value: unknown): value is Record<string, unknown> { return !!value && typeof value === "object" && !Array.isArray(value); }
function ids(value: unknown) { return Array.isArray(value) && value.every((item) => object(item) && typeof item.id === "string" && item.id.length > 0 && item.id.length <= 200) && new Set(value.map((item) => item.id)).size === value.length; }

export function validateContentPayload(key: string, value: unknown) {
  if (!object(value)) throw new StorageValidationError("Invalid content payload.");
  const version = Number(key.split(":v").at(-1));
  if (value.version !== version) throw new StorageValidationError("Content schema version does not match its key.");
  if (key.startsWith("resume-documents:")) {
    if (!ids(value.documents) || !(value.documents as Record<string, unknown>[]).every((document) => typeof document.title === "string" && document.title.length <= 500)) throw new StorageValidationError("Invalid resume documents.");
    return;
  }
  if (key.startsWith("blog-posts:")) {
    if (!ids(value.created) || !ids(value.overrides) || !Array.isArray(value.deletedIds) || !value.deletedIds.every((id: unknown) => typeof id === "string")) throw new StorageValidationError("Invalid blog records.");
    return;
  }
  if (key === "portfolio-drafts:v1" || key === "showcase-drafts:v1") {
    if (!ids(value.drafts)) throw new StorageValidationError("Invalid draft records.");
    return;
  }
  if (key === "platform-content-sync:v1") {
    if (!Array.isArray(value.decisions) || !ids(value.links)) throw new StorageValidationError("Invalid content links.");
    return;
  }
  if (key === "platform-content-preferences:v1" && value.identity !== undefined && !object(value.identity)) throw new StorageValidationError("Invalid shared preferences.");
}
