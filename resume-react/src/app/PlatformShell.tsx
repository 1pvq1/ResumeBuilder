import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { appNavItems, featuredWorkNavItems, isResumeShelllessPath } from "./routeManifest";
import { siteProfile } from "../content/site";
import { useAppPreferences } from "./preferences/AppPreferencesProvider";
import { PageHelpGuide } from "./PageHelpGuide";
import { AppearanceControls } from "./preferences/PreferenceControls";
import { SettingsPanel } from "./preferences/SettingsPanel";
import { getThemeScopeProps } from "./preferences/themeScope";
import CyberpunkGlyph, { type CyberpunkGlyphName } from "../shared/ui/CyberpunkGlyph";
import { NotificationCenter } from "./NotificationCenter";
import { usePlatformIdentity } from "./identity/usePlatformIdentity";

function isActivePath(currentPath: string, targetPath: string) {
  if (targetPath === "/") {
    return currentPath === "/";
  }

  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

function UtilityButton({
  description,
  disabled,
  icon,
  label,
  onClick,
  tone = "secondary",
}: {
  description: string;
  disabled?: boolean;
  icon: CyberpunkGlyphName;
  label: string;
  onClick: () => void;
  tone?: "primary" | "secondary";
}) {
  return (
    <button
      type="button"
      aria-label={description}
      className={`c-button c-button--${tone} pg-platform-shell__utility-button`}
      data-tooltip={description}
      disabled={disabled}
      onClick={onClick}
    >
      <CyberpunkGlyph name={icon} className="pg-platform-shell__utility-icon" />
      <span className="pg-platform-shell__utility-label">{label}</span>
    </button>
  );
}

export default function PlatformShell() {
  const location = useLocation();
  const headerRef = useRef<HTMLElement | null>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const {
    closeSettingsPanel,
    isEditModeAvailable,
    openSettingsPanel,
    appMode,
    setAppMode,
    utilityButtonDisplay,
    ...preferences
  } = useAppPreferences();
  const { resolvedIdentity } = usePlatformIdentity();

  useEffect(() => {
    closeSettingsPanel();

    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      });
    }
  }, [closeSettingsPanel, location.pathname]);

  useEffect(() => {
    const header = headerRef.current;

    if (!header) {
      return undefined;
    }

    const updateHeaderHeight = () => {
      setHeaderHeight(header.getBoundingClientRect().height);
    };

    updateHeaderHeight();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(() => updateHeaderHeight());
      observer.observe(header);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateHeaderHeight);
    return () => window.removeEventListener("resize", updateHeaderHeight);
  }, []);

  if (isResumeShelllessPath(location.pathname)) {
      return <Outlet />;
  }

  const modeDescription = appMode === "edit" ? "Switch to view mode" : "Switch to edit mode";

  const utilityDock = typeof document === "undefined"
    ? null
    : createPortal(
        <div
          className="theme-scope pg-platform-shell__utility-area u-hide-print"
          data-utility-display={utilityButtonDisplay}
          {...getThemeScopeProps({ ...preferences, appMode, utilityButtonDisplay })}
        >
          {appMode === "edit" ? (
            <div className="pg-platform-shell__mode-status" role="status">
              Edit Mode
            </div>
          ) : null}

          <div className="pg-platform-shell__utility-rail pg-platform-shell__utility-rail--persistent">
            <UtilityButton
              description="Open appearance settings"
              icon="target"
              label="More"
              onClick={() => openSettingsPanel("appearance")}
              tone="primary"
            />
            <UtilityButton
              description="Open settings"
              icon="settings"
              label="Settings"
              onClick={() => openSettingsPanel("appearance")}
            />
            <UtilityButton
              description={isEditModeAvailable ? modeDescription : "Edit mode unavailable"}
              disabled={!isEditModeAvailable}
              icon={appMode === "edit" ? "user" : "code"}
              label={appMode === "edit" ? "View" : "Edit"}
              onClick={() => setAppMode(appMode === "edit" ? "view" : "edit")}
            />
          </div>
        </div>,
        document.body,
      );

  const shellStyle = {
    "--platform-header-height": `${Math.max(headerHeight, 0)}px`,
  } as CSSProperties;

  return (
    <div className="pg-platform-shell" style={shellStyle}>
      <header ref={headerRef} className="pg-platform-shell__header u-hide-print">
        <div className="o-container pg-platform-shell__header-inner">
          <div className="pg-platform-shell__brand-block">
            <NavLink to="/" className="pg-platform-shell__brand">
              {resolvedIdentity.displayName}
            </NavLink>
            <span className="pg-platform-shell__tagline" title={siteProfile.tagline}>{siteProfile.tagline}</span>
          </div>

          <nav className="pg-platform-shell__nav" aria-label="Primary navigation">
            {appNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `pg-platform-shell__nav-link ${isActive || isActivePath(location.pathname, item.to) ? "pg-platform-shell__nav-link--active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div
              className={`pg-platform-shell__nav-pair ${featuredWorkNavItems.some((item) => isActivePath(location.pathname, item.to)) ? "pg-platform-shell__nav-pair--active" : ""}`}
              role="group"
              aria-label="Featured work"
            >
              {featuredWorkNavItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `pg-platform-shell__nav-link pg-platform-shell__nav-link--paired ${isActive || isActivePath(location.pathname, item.to) ? "pg-platform-shell__nav-link--active" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>

          <div className="pg-platform-shell__controls">
            <AppearanceControls idPrefix="header" surface="header" />
            <NotificationCenter />
            <PageHelpGuide />
          </div>
        </div>
      </header>

      <main className="pg-platform-shell__main">
        <Outlet />
      </main>

      <footer className="pg-platform-shell__footer u-hide-print">
        <div className="o-container pg-platform-shell__footer-inner">
          <span>{resolvedIdentity.displayName} · A composed platform for professional signal, selected work, and technical writing.</span>
          <span>{siteProfile.email}</span>
        </div>
      </footer>
      {utilityDock}
      <SettingsPanel />
    </div>
  );
}
