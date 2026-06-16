import { NavLink, Outlet, useLocation } from "react-router-dom";
import { appNavItems, isResumePrintPath } from "./routeManifest";
import { siteProfile } from "../content/site";
import { useThemePreference } from "../shared/theme/ThemeProvider";
import type { ThemeId } from "../content/types";
import styles from "./PlatformShell.module.css";

function isActivePath(currentPath: string, targetPath: string) {
  if (targetPath === "/") {
    return currentPath === "/";
  }

  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

export default function PlatformShell() {
  const location = useLocation();
  const isPrintRoute = isResumePrintPath(location.pathname);
  const { themeId, mode, setThemeId, toggleMode } = useThemePreference();

  if (isPrintRoute) {
    return <Outlet />;
  }

  return (
    <div className={styles.shell}>
      <header className={`${styles.header} u-hide-print`}>
        <div className={`o-container ${styles.headerInner}`}>
          <div className={styles.brandBlock}>
            <NavLink to="/" className={styles.brand}>
              {siteProfile.name}
            </NavLink>
            <span className={styles.tagline}>{siteProfile.tagline}</span>
          </div>

          <nav className={styles.nav} aria-label="Primary navigation">
            {appNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive || isActivePath(location.pathname, item.to) ? styles.navLinkActive : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.controls}>
            <label className="u-screen-reader-only" htmlFor="platform-theme-select">
              Theme
            </label>
            <select
              id="platform-theme-select"
              className={styles.themeSelect}
              value={themeId}
              onChange={(event) => setThemeId(event.target.value as ThemeId)}
            >
              <option value="minimal">Minimal</option>
              <option value="cyberpunk">Cyberpunk</option>
              <option value="fluent">Fluent</option>
              <option value="material">Material</option>
            </select>

            <button type="button" className={styles.modeButton} onClick={toggleMode}>
              {mode === "dark" ? "Switch to Light" : "Switch to Dark"}
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={`${styles.footer} u-hide-print`}>
        <div className={`o-container ${styles.footerInner}`}>
          <span>{siteProfile.name} · Personal platform for resume, portfolio, and writing</span>
          <span>{siteProfile.email}</span>
        </div>
      </footer>
    </div>
  );
}
