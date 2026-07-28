import type { ReactNode } from "react";
import { useAppPreferences } from "@app/preferences/AppPreferencesProvider";
import { DEFAULT_APP_PREFERENCES } from "@app/preferences/storage";
import { getThemeScopeProps } from "@app/preferences/themeScope";
import type { CyberpunkPreferences } from "@app/preferences/types";

export function LabScope({ preferences, children }: { preferences: CyberpunkPreferences; children: ReactNode }) {
  const { darkness, mode } = useAppPreferences();
  return <div className="theme-scope cp-scope cp-lab__scope" {...getThemeScopeProps({ ...DEFAULT_APP_PREFERENCES, themeId: "cyberpunk", mode, darkness, appMode: "view", cyberpunk: preferences })}>{children}</div>;
}
