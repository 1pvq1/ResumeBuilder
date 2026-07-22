import { siteProfile } from "../../content/site";
import { usePlatformIdentity } from "../identity/usePlatformIdentity";

export function PlatformFooter() {
  const { resolvedIdentity } = usePlatformIdentity();

  return (
    <footer className="pg-platform-shell__footer u-hide-print">
      <div className="o-container pg-platform-shell__footer-inner">
        <span>{resolvedIdentity.displayName} · A composed platform for professional signal, selected work, and technical writing.</span>
        <span>{siteProfile.email}</span>
      </div>
    </footer>
  );
}
