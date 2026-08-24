import { createPortal } from "react-dom";
import { Suspense, useEffect, useRef, type CSSProperties } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { isResumeShelllessPath } from "../routeManifest";
import { usePreferenceActions } from "../preferences/AppPreferencesProvider";
import { SettingsPanel } from "../preferences/SettingsPanel";
import { PlatformFooter } from "./PlatformFooter";
import { PlatformHeader } from "./PlatformHeader";
import { PlatformUtilityDock } from "./PlatformUtilityDock";
import { usePlatformHeaderHeight } from "./usePlatformHeaderHeight";

export default function PlatformShell() {
  const location = useLocation();
  const headerRef = useRef<HTMLElement | null>(null);
  const headerHeight = usePlatformHeaderHeight(headerRef);
  const { closeSettingsPanel } = usePreferenceActions();

  useEffect(() => {
    closeSettingsPanel();

    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      });
    }
  }, [closeSettingsPanel, location.pathname]);

  if (isResumeShelllessPath(location.pathname)) {
    return <Suspense fallback={<RouteFallback />}><Outlet /></Suspense>;
  }

  const utilityDock = typeof document === "undefined"
    ? null
    : createPortal(<PlatformUtilityDock />, document.body);

  const shellStyle = {
    "--platform-header-height": `${Math.max(headerHeight, 0)}px`,
  } as CSSProperties;

  return (
    <div className="pg-platform-shell" style={shellStyle}>
      <PlatformHeader headerRef={headerRef} />

      <main className="pg-platform-shell__main">
        <Suspense fallback={<RouteFallback />}><Outlet /></Suspense>
      </main>

      <PlatformFooter />
      {utilityDock}
      <SettingsPanel />
    </div>
  );
}

function RouteFallback() {
  return (
    <div className="o-container pg-platform-shell__route-fallback" aria-live="polite">
      <section className="c-card c-card--soft">
        <p>Loading view...</p>
      </section>
    </div>
  );
}
