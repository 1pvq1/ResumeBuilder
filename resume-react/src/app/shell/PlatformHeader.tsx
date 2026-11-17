import { NavLink, useLocation } from "react-router-dom";
import { siteProfile } from "../../content/site";
import { getAppUiStrings } from "../i18n/appStrings";
import { usePlatformIdentity } from "../identity/usePlatformIdentity";
import { getFeaturedNavItems, getPlatformNavItems } from "../moduleManifest";
import { useAppPreferences } from "../preferences/AppPreferencesProvider";
import { AppearanceControls } from "../preferences/PreferenceControls";
import { NotificationCenter } from "../NotificationCenter";
import { PageHelpGuide } from "../PageHelpGuide";

function isActivePath(currentPath: string, targetPath: string) {
  if (targetPath === "/") {
    return currentPath === "/";
  }

  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

export function PlatformHeader({
  headerRef,
}: {
  headerRef: React.RefObject<HTMLElement | null>;
}) {
  const location = useLocation();
  const { locale } = useAppPreferences();
  const { resolvedIdentity } = usePlatformIdentity();
  const strings = getAppUiStrings(locale);
  const appNavItems = getPlatformNavItems(locale);
  const featuredWorkNavItems = getFeaturedNavItems(locale);

  return (
    <header ref={headerRef} className="pg-platform-shell__header u-hide-print">
      <div className="o-container pg-platform-shell__header-inner">
        <div className="pg-platform-shell__brand-block">
          <NavLink to="/" className="pg-platform-shell__brand">
            {resolvedIdentity.displayName}
          </NavLink>
          <span className="pg-platform-shell__tagline" title={siteProfile.tagline}>{siteProfile.tagline}</span>
        </div>

        <nav className="pg-platform-shell__nav" aria-label={strings.primaryNavigation}>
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
            aria-label={strings.featuredWork}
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
  );
}
