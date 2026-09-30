import { getSharedContentStorage } from "../../../app/storage/SharedContentClient";

export interface BlogStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function getBrowserBlogStorage(): BlogStorage | undefined {
  if (typeof window === "undefined") return undefined;
  return getSharedContentStorage() ?? window.localStorage;
}
