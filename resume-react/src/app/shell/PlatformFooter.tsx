import { siteProfile } from "../../content/site";
import { getAppUiStrings } from "../i18n/appStrings";
import { usePlatformIdentity } from "../identity/usePlatformIdentity";
import { useAppPreferences } from "../preferences/AppPreferencesProvider";

export function PlatformFooter() {
  const { locale } = useAppPreferences();
  const strings = getAppUiStrings(locale);
  const { resolvedIdentity } = usePlatformIdentity();

  return (
    <footer className="pg-platform-shell__footer u-hide-print">
      <div className="o-container pg-platform-shell__footer-inner">
        <span>
          {resolvedIdentity.displayName} · {strings.footerSummary}
        </span>
        <span>{siteProfile.email}</span>
      </div>
    </footer>
  );
}
