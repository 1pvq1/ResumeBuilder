import { useEffect, useSyncExternalStore } from "react";
import { getThemeScopeProps } from "@app/preferences/themeScope";
import type { ObservableStore } from "../store/createObservableStore";
import type { AppPreferences } from "@app/preferences/types";
import { writeAppPreferences, type PreferencesStorage } from "@app/preferences/storage";

export function PreferenceDomSynchronizer({
  preferencesStore,
  storage,
}: {
  preferencesStore: ObservableStore<AppPreferences>;
  storage?: PreferencesStorage;
}) {
  const preferences = useSyncExternalStore(
    preferencesStore.subscribe,
    preferencesStore.getSnapshot,
    preferencesStore.getSnapshot,
  );

  useEffect(() => {
    writeAppPreferences(preferences, storage);

    if (typeof document === "undefined") {
      return;
    }

    const root = document.documentElement;
    const scope = getThemeScopeProps(preferences);
    Object.entries(scope).forEach(([key, value]) => {
      if (key === "style") {
        Object.entries(value).forEach(([property, propertyValue]) => {
          root.style.setProperty(property, String(propertyValue));
        });
        return;
      }
      root.setAttribute(key, String(value));
    });
  }, [preferences, storage]);

  return null;
}
