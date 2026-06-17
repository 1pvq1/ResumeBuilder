import { useEffect } from "react";
import { createPortal } from "react-dom";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { appNavItems, isResumePrintPath, isResumeViewerPath } from "./routeManifest";
import { siteProfile } from "../content/site";
import { useAppPreferences } from "./preferences/AppPreferencesProvider";
import { AppearanceControls } from "./preferences/PreferenceControls";
import { SettingsPanel } from "./preferences/SettingsPanel";
import { getThemeScopeProps } from "./preferences/themeScope";

function isActivePath(currentPath: string, targetPath: string) {
  if (targetPath === "/") {
    return currentPath === "/";
  }

  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

export default function PlatformShell() {
  const location = useLocation();
  const isPrintRoute = isResumePrintPath(location.pathname);
  const isResumeViewerRoute = isResumeViewerPath(location.pathname);
  const {
    closeSettingsPanel,
    openSettingsPanel,
    appMode,
    ...preferences
  } = useAppPreferences();

  useEffect(() => {
    closeSettingsPanel();
  }, [closeSettingsPanel, location.pathname]);

  if (isPrintRoute || isResumeViewerRoute) {
    return <Outlet />;
  }

  const utilityDock = typeof document === "undefined"
    ? null
    : createPortal(
        <div
          className="theme-scope pg-platform-shell__utility-area u-hide-print"
          {...getThemeScopeProps({ ...preferences, appMode })}
        >
          {appMode === "edit" ? (
            <div className="pg-platform-shell__mode-status" role="status">
              Edit Mode
            </div>
          ) : null}

          <div className="pg-platform-shell__utility-rail pg-platform-shell__utility-rail--persistent">
            <button
              type="button"
              className="c-button c-button--primary pg-platform-shell__utility-button"
              onClick={() => openSettingsPanel("appearance")}
            >
              more
            </button>
            <button
              type="button"
              className="c-button c-button--secondary pg-platform-shell__utility-button"
              onClick={() => openSettingsPanel("appearance")}
            >
              Settings
            </button>
            <button
              type="button"
              className="c-button c-button--secondary pg-platform-shell__utility-button"
              onClick={() => openSettingsPanel("mode")}
            >
              Mode
            </button>
          </div>
        </div>,
        document.body,
      );

  return (
    <div className="pg-platform-shell">
      <header className="pg-platform-shell__header u-hide-print">
        <div className="o-container pg-platform-shell__header-inner">
          <div className="pg-platform-shell__brand-block">
            <NavLink to="/" className="pg-platform-shell__brand">
              {siteProfile.name}
            </NavLink>
            <span className="pg-platform-shell__tagline">{siteProfile.tagline}</span>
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
          </nav>

          <div className="pg-platform-shell__controls">
            <AppearanceControls idPrefix="header" surface="header" />
          </div>
        </div>
      </header>

      <main className="pg-platform-shell__main">
        <Outlet />
      </main>

      <footer className="pg-platform-shell__footer u-hide-print">
        <div className="o-container pg-platform-shell__footer-inner">
          <span>{siteProfile.name} · Personal platform for resume, portfolio, and writing</span>
          <span>{siteProfile.email}</span>
        </div>
      </footer>
      {utilityDock}
      <SettingsPanel />
    </div>
  );
}
