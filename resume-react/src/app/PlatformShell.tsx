import { NavLink, Outlet, useLocation } from "react-router-dom";
import { appNavItems, isResumePrintPath } from "./routeManifest";
import { siteProfile } from "../content/site";
import { useThemePreference } from "../shared/theme/ThemeProvider";
import type { ThemeId } from "../content/types";

const themeOptions: Array<{ id: ThemeId; label: string }> = [
  { id: "minimal", label: "Minimal" },
  { id: "cyberpunk", label: "Cyberpunk" },
  { id: "fluent", label: "Fluent" },
  { id: "material", label: "Material" },
];

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="pg-platform-shell__tone-svg" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <path
        d="M12 1.75v3M12 19.25v3M4.75 12h-3M22.25 12h-3M5.64 5.64l2.12 2.12M16.24 16.24l2.12 2.12M18.36 5.64l-2.12 2.12M7.76 16.24l-2.12 2.12"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="pg-platform-shell__tone-svg" aria-hidden="true">
      <path
        d="M15.5 2.75a8.9 8.9 0 1 0 5.75 15.76A9.8 9.8 0 0 1 15.5 2.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

function isActivePath(currentPath: string, targetPath: string) {
  if (targetPath === "/") {
    return currentPath === "/";
  }

  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

export default function PlatformShell() {
  const location = useLocation();
  const isPrintRoute = isResumePrintPath(location.pathname);
  const { themeId, mode, setThemeId, setMode } = useThemePreference();

  if (isPrintRoute) {
    return <Outlet />;
  }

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
            <label className="u-screen-reader-only" htmlFor="platform-theme-select">
              Theme
            </label>
            <select
              id="platform-theme-select"
              className="pg-platform-shell__theme-select"
              value={themeId}
              onChange={(event) => setThemeId(event.target.value as ThemeId)}
            >
              {themeOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>

            <div className="pg-platform-shell__mode-segment" role="group" aria-label="Color mode">
              <button
                type="button"
                aria-pressed={mode === "light"}
                className={`c-button pg-platform-shell__mode-option ${mode === "light" ? "pg-platform-shell__mode-option--active c-button--primary" : "c-button--ghost"}`}
                onClick={() => setMode("light")}
              >
               <span className="pg-platform-shell__tone-icon" aria-hidden="true" title="Light Mode">
                <SunIcon />
              </span>
                Light
              </button>
              <button
                type="button"
                aria-pressed={mode === "dark"}
                className={`c-button pg-platform-shell__mode-option ${mode === "dark" ? "pg-platform-shell__mode-option--active c-button--primary" : "c-button--ghost"}`}
                onClick={() => setMode("dark")}
              >
              <span className="pg-platform-shell__tone-icon" aria-hidden="true" title="Dark Mode">
                <MoonIcon />
              </span>
                Dark
              </button>
            </div>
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
    </div>
  );
}
