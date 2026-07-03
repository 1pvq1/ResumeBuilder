import { useLocation } from "react-router-dom";
import CyberpunkGlyph from "../shared/ui/CyberpunkGlyph";
import { getPlatformModuleByPath } from "./moduleManifest";
import { getPageHelpContent } from "./pageHelpGuide.config";
import { usePlatformWorkspace } from "./workspace/PlatformWorkspaceProvider";

export function PageHelpGuide() {
  const { pathname } = useLocation();
  const { getModuleReadiness } = usePlatformWorkspace();
  const content = getPageHelpContent(pathname);
  const currentModule = getPlatformModuleByPath(pathname);
  const readiness = getModuleReadiness(currentModule.id);
  const contextualTips = readiness
    ? [
        `Authoring readiness: ${readiness.authoringReadiness}. Publishing readiness: ${readiness.publishingReadiness}.`,
        readiness.issues[0]?.detail ?? "",
      ].filter(Boolean)
    : [];
  const tips = [...content.tips, ...contextualTips].slice(0, 4);

  return (
    <div className="pg-platform-shell__help-guide">
      <button
        type="button"
        className="c-button c-button--ghost pg-platform-shell__help-button"
        aria-label="Page help guide"
        aria-describedby="platform-page-help"
      >
        <CyberpunkGlyph name="info" className="pg-platform-shell__help-icon" />
      </button>
      <aside className="pg-platform-shell__help-tooltip" id="platform-page-help" role="tooltip">
        <strong className="pg-platform-shell__help-title">{content.title}</strong>
        <ul className="pg-platform-shell__help-list">
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
