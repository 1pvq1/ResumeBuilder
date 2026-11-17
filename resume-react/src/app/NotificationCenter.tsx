import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getAppUiStrings } from "./i18n/appStrings";
import { useAppPreferences } from "./preferences/AppPreferencesProvider";
import Glyph from "../shared/ui/primitives/Glyph";
import { getPlatformModuleByPath } from "./moduleManifest";
import { usePlatformWorkspace } from "./workspace/PlatformWorkspaceProvider";

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const { locale } = useAppPreferences();
  const strings = getAppUiStrings(locale);
  const currentModule = getPlatformModuleByPath(pathname);
  const {
    notifications,
    getModuleReadiness,
    acceptSuggestion,
    dismissSuggestion,
    deferSuggestion,
  } = usePlatformWorkspace();
  const currentModuleReadiness = getModuleReadiness(currentModule.id);
  const unresolvedNotifications = useMemo(
    () => notifications.filter((item) => item.severity === "action" || item.severity === "warning").length,
    [notifications],
  );

  const statusText = currentModuleReadiness
    ? strings.moduleReadinessStatus
        .replace("{label}", currentModuleReadiness.label)
        .replace("{authoringReadiness}", currentModuleReadiness.authoringReadiness)
        .replace("{publishingReadiness}", currentModuleReadiness.publishingReadiness)
    : strings.moduleReadinessAvailable;

  return (
    <div className="pg-platform-shell__notification-center">
      <button
        type="button"
        className="c-button c-button--ghost pg-platform-shell__notification-button"
        aria-expanded={isOpen}
        aria-label={strings.notificationsButtonLabel}
        onClick={() => setIsOpen((current) => !current)}
      >
        <Glyph name="target" className="pg-platform-shell__help-icon" />
        {unresolvedNotifications > 0 ? (
          <span className="pg-platform-shell__notification-badge">{unresolvedNotifications}</span>
        ) : null}
      </button>

      {isOpen ? (
        <aside className="pg-platform-shell__notification-panel" role="dialog" aria-label={strings.notificationsPanelLabel}>
          <div className="pg-platform-shell__notification-header">
            <div>
              <strong>{strings.platformStatus}</strong>
              <p className="pg-platform-shell__notification-copy">{statusText}</p>
            </div>
            <button type="button" className="c-button c-button--ghost" onClick={() => setIsOpen(false)}>
              {strings.close}
            </button>
          </div>

          <div className="pg-platform-shell__notification-list">
            {notifications.length === 0 ? (
              <section className="c-card c-card--soft pg-platform-shell__notification-item">
                <strong>{strings.allQuietTitle}</strong>
                <p className="pg-platform-shell__notification-copy">{strings.allQuietDescription}</p>
              </section>
            ) : (
              notifications.map((item) => (
                <article
                  key={item.id}
                  className="c-card c-card--soft pg-platform-shell__notification-item"
                  data-severity={item.severity}
                >
                  <div className="pg-platform-shell__notification-item-header">
                    <strong>{item.title}</strong>
                    <span className="pg-platform-shell__notification-chip">{item.category}</span>
                  </div>
                  <p className="pg-platform-shell__notification-copy">{item.detail}</p>
                  <div className="pg-platform-shell__notification-actions">
                    <Link to={item.route} className="c-button c-button--secondary" onClick={() => setIsOpen(false)}>
                      {strings.open}
                    </Link>
                    {item.relatedSuggestionId ? (
                      <>
                        <button
                          type="button"
                          className="c-button c-button--primary"
                          onClick={() => acceptSuggestion(item.relatedSuggestionId!)}
                        >
                          {strings.accept}
                        </button>
                        <button
                          type="button"
                          className="c-button c-button--ghost"
                          onClick={() => deferSuggestion(item.relatedSuggestionId!)}
                        >
                          {strings.later}
                        </button>
                        <button
                          type="button"
                          className="c-button c-button--ghost"
                          onClick={() => dismissSuggestion(item.relatedSuggestionId!)}
                        >
                          {strings.dismiss}
                        </button>
                      </>
                    ) : null}
                  </div>
                </article>
              ))
            )}
          </div>
        </aside>
      ) : null}
    </div>
  );
}
