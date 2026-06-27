import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import MarkdownContent from "../../../../shared/ui/MarkdownContent";

interface BlogMarkdownLiveEditorProps {
  readonly markdown: string;
  readonly livePreviewEnabled: boolean;
  readonly error?: string;
  readonly onChange: (markdown: string) => void;
}

export default function BlogMarkdownLiveEditor({ markdown, livePreviewEnabled, error, onChange }: BlogMarkdownLiveEditorProps) {
  const [activeLineIndex, setActiveLineIndex] = useState(0);
  const activeLineRef = useRef<HTMLTextAreaElement | null>(null);
  const lines = useMemo(() => markdown.split("\n"), [markdown]);
  const resolvedActiveLineIndex = Math.min(activeLineIndex, Math.max(0, lines.length - 1));
  const frontmatterRange = useMemo(() => findFrontmatterRange(lines), [lines]);

  useEffect(() => {
    const activeLine = activeLineRef.current;
    if (livePreviewEnabled && activeLine && document.activeElement !== activeLine) activeLine.focus();
  }, [resolvedActiveLineIndex, livePreviewEnabled]);

  function updateLine(lineIndex: number, nextValue: string) {
    const replacementLines = nextValue.split("\n");
    const nextLines = [
      ...lines.slice(0, lineIndex),
      ...replacementLines,
      ...lines.slice(lineIndex + 1),
    ];
    onChange(nextLines.join("\n"));
    setActiveLineIndex(lineIndex + replacementLines.length - 1);
  }

  function handleSourceKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    const target = event.currentTarget;
    if (event.key === "Tab") {
      event.preventDefault();
      const start = target.selectionStart;
      const end = target.selectionEnd;
      onChange(`${markdown.slice(0, start)}  ${markdown.slice(end)}`);
      requestAnimationFrame(() => {
        target.selectionStart = start + 2;
        target.selectionEnd = start + 2;
      });
    }
  }

  if (!livePreviewEnabled) {
    return (
      <div className="p-blog-editor__source-shell">
        <textarea
          className="c-field p-blog-editor__content"
          value={markdown}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleSourceKeyDown}
          spellCheck={false}
          aria-label="Markdown source"
        />
        <p className="p-blog-meta">Source mode shows the complete Markdown document, including YAML frontmatter.</p>
        {error ? <span className="p-blog-field-error">{error}</span> : null}
      </div>
    );
  }

  return (
    <div className="p-blog-live-editor" aria-label="Live Markdown editor">
      <div className="p-blog-live-editor__toolbar">
        <span className="p-blog-meta">Live render mode</span>
        <span className="p-blog-meta">Click a line to edit its Markdown source; move away to render it.</span>
      </div>
      <div className="p-blog-live-editor__surface">
        {lines.map((line, lineIndex) => {
          const isActive = lineIndex === resolvedActiveLineIndex;
          const isFrontmatter = isLineInRange(lineIndex, frontmatterRange);
          return (
            <div
              className={`p-blog-live-editor__line${isActive ? " is-active" : ""}${isFrontmatter ? " is-frontmatter" : ""}`}
              key={`${lineIndex}-${isActive ? "active" : "rendered"}`}
              onClick={() => setActiveLineIndex(lineIndex)}
            >
              <span className="p-blog-live-editor__gutter" aria-hidden="true">{lineIndex + 1}</span>
              {isActive ? (
                <textarea
                  ref={activeLineRef}
                  className="p-blog-live-editor__line-source"
                  value={line}
                  onChange={(event) => updateLine(lineIndex, event.target.value)}
                  onKeyDown={handleSourceKeyDown}
                  rows={Math.max(1, line.split("\n").length)}
                  spellCheck={false}
                  aria-label={`Markdown source line ${lineIndex + 1}`}
                />
              ) : (
                <button type="button" className="p-blog-live-editor__line-rendered" onFocus={() => setActiveLineIndex(lineIndex)}>
                  <RenderedMarkdownLine line={line} isFrontmatter={isFrontmatter} />
                </button>
              )}
            </div>
          );
        })}
      </div>
      {error ? <span className="p-blog-field-error">{error}</span> : null}
    </div>
  );
}

function RenderedMarkdownLine({ line, isFrontmatter }: { readonly line: string; readonly isFrontmatter: boolean }) {
  if (!line.trim()) return <span className="p-blog-live-editor__blank-line" aria-hidden="true" />;
  if (isFrontmatter) return <code>{line}</code>;
  if (line.trim().startsWith("```")) return <code>{line}</code>;
  return <MarkdownContent content={line} />;
}

function findFrontmatterRange(lines: readonly string[]) {
  if (lines[0]?.trim() !== "---") return null;
  const closingIndex = lines.findIndex((line, index) => index > 0 && line.trim() === "---");
  return closingIndex > 0 ? { start: 0, end: closingIndex } : { start: 0, end: lines.length - 1 };
}

function isLineInRange(lineIndex: number, range: { readonly start: number; readonly end: number } | null) {
  return range ? lineIndex >= range.start && lineIndex <= range.end : false;
}
