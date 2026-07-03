import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import CyberpunkGlyph from "../shared/ui/CyberpunkGlyph";
import { getPlatformModuleByPath } from "./moduleManifest";
import { usePlatformWorkspace } from "./workspace/PlatformWorkspaceProvider";

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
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

  return (
    <div className="pg-platform-shell__notification-center">
      <button
        type="button"
        className="c-button c-button--ghost pg-platform-shell__notification-button"
        aria-expanded={isOpen}
        aria-label="Platform notifications"
        onClick={() => setIsOpen((current) => !current)}
      >
        <CyberpunkGlyph name="target" className="pg-platform-shell__help-icon" />
        {unresolvedNotifications > 0 ? (
          <span className="pg-platform-shell__notification-badge">{unresolvedNotifications}</span>
        ) : null}
      </button>

      {isOpen ? (
        <aside className="pg-platform-shell__notification-panel" role="dialog" aria-label="Platform notifications">
          <div className="pg-platform-shell__notification-header">
            <div>
              <strong>Platform status</strong>
              <p className="pg-platform-shell__notification-copy">
                {currentModuleReadiness
                  ? `${currentModuleReadiness.label}: authoring ${currentModuleReadiness.authoringReadiness}, publishing ${currentModuleReadiness.publishingReadiness}.`
                  : "Module readiness is available across the platform."}
              </p>
            </div>
            <button
              type="button"
              className="c-button c-button--ghost"
              onClick={() => setIsOpen(false)}
            >
              Close
            </button>
          </div>

          <div className="pg-platform-shell__notification-list">
            {notifications.length === 0 ? (
              <section className="c-card c-card--soft pg-platform-shell__notification-item">
                <strong>Everything is quiet</strong>
                <p className="pg-platform-shell__notification-copy">
                  No sync prompts or module readiness alerts are active right now.
                </p>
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
                      Open
                    </Link>
                    {item.relatedSuggestionId ? (
                      <>
                        <button
                          type="button"
                          className="c-button c-button--primary"
                          onClick={() => acceptSuggestion(item.relatedSuggestionId!)}
                        >
                          Accept
                        </button>
                        <button
                          type="button"
                          className="c-button c-button--ghost"
                          onClick={() => deferSuggestion(item.relatedSuggestionId!)}
                        >
                          Later
                        </button>
                        <button
                          type="button"
                          className="c-button c-button--ghost"
                          onClick={() => dismissSuggestion(item.relatedSuggestionId!)}
                        >
                          Dismiss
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
