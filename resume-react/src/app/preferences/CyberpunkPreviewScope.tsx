import type { ReactNode } from "react";
import { getThemeScopeProps } from "./themeScope";
import type { CyberpunkPreferences } from "./types";

export function CyberpunkPreviewScope({
  cyberpunk,
  children,
  mode,
  darkness,
  className = "",
}: {
  cyberpunk: CyberpunkPreferences;
  children: ReactNode;
  mode: "light" | "dark";
  darkness: number;
  className?: string;
}) {
  const props = getThemeScopeProps({
    themeId: "cyberpunk",
    mode,
    darkness,
    appMode: "view",
    utilityButtonDisplay: "icons",
    blogContentManifestPath: "",
    cyberpunk,
  });

  return (
    <div className={`theme-scope cp-scope pg-platform-shell__cyberpunk-preview ${className}`} {...props}>
      {children}
    </div>
  );
}
