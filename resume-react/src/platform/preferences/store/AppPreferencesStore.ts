import type { AppPreferences } from "@app/preferences/types";
import type { PreferencesStorage } from "@app/preferences/storage";
import { readAppPreferences } from "@app/preferences/storage";
import { createObservableStore } from "./createObservableStore";

export function createAppPreferencesStore(storage: PreferencesStorage | undefined, allowEditMode: boolean) {
  return createObservableStore<AppPreferences>(readAppPreferences(storage, allowEditMode));
}
