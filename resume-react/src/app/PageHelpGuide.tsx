import { useLocation } from "react-router-dom";
import CyberpunkGlyph from "../shared/ui/CyberpunkGlyph";
import { getPageHelpContent } from "./pageHelpGuide.config";

export function PageHelpGuide() {
  const { pathname } = useLocation();
  const content = getPageHelpContent(pathname);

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
          {content.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
