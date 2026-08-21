import type { CSSProperties, ReactNode } from "react";
import { useAppPreferences } from "../../../../app/preferences/AppPreferencesProvider";
import { getCyberpunkScopeAttributes } from "../../../../app/preferences/themeScope";
import { getThemeBrightness } from "../../../../app/preferences/storage";
import type { ResumeDesignSettings } from "../../../../content/types";
import { getResumeDesignScopeProps } from "../../resumeDesign";

export default function ResumeThemeScope({
  design,
  children,
}: {
  design: ResumeDesignSettings;
  children: ReactNode;
}) {
  const { themeId, mode, darkness, cyberpunk } = useAppPreferences();
  const designScope = getResumeDesignScopeProps(design);
  const resolvedThemeId = design.themeId === "app" ? themeId : design.themeId;

  return (
    <div
      className={`theme-scope ${designScope.className}`}
      data-theme={resolvedThemeId}
      data-mode={mode}
      data-avatar-shape={designScope["data-avatar-shape"]}
      data-certificate-image-aspect={designScope["data-certificate-image-aspect"]}
      data-resume-theme={designScope["data-resume-theme"]}
      {...getCyberpunkScopeAttributes(cyberpunk)}
      style={{
        ...designScope.style,
        "--theme-darkness": String(darkness),
        "--theme-brightness": getThemeBrightness(mode, darkness),
      } as CSSProperties}
    >
      {children}
    </div>
  );
}
