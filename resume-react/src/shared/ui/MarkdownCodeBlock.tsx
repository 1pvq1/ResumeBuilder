import { useEffect, useState } from "react";
import { Highlight, type PrismTheme } from "prism-react-renderer";
import { languageLabel, normalizeMarkdownLanguage } from "../lib/markdownLanguages";

const MARKDOWN_CODE_THEME: PrismTheme = {
  plain: { color: "var(--color-text)", backgroundColor: "transparent" },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "var(--color-text-muted)", fontStyle: "italic" } },
    { types: ["punctuation"], style: { color: "var(--color-text-muted)" } },
    { types: ["property", "tag", "constant", "symbol", "deleted"], style: { color: "var(--color-danger, #d92d20)" } },
    { types: ["boolean", "number"], style: { color: "var(--color-warning, #b54708)" } },
    { types: ["selector", "attr-name", "string", "char", "builtin", "inserted"], style: { color: "var(--color-success, #067647)" } },
    { types: ["operator", "entity", "url", "string"], style: { color: "var(--color-accent)" } },
    { types: ["atrule", "attr-value", "keyword"], style: { color: "var(--color-accent-strong, var(--color-accent))", fontWeight: "600" } },
    { types: ["function", "class-name"], style: { color: "var(--color-info, var(--color-accent))" } },
    { types: ["regex", "important", "variable"], style: { color: "var(--color-warning, #b54708)" } },
  ],
};

export default function MarkdownCodeBlock({ code, language, copyEnabled = true }: {
  readonly code: string;
  readonly language?: string;
  readonly copyEnabled?: boolean;
}) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const normalizedLanguage = normalizeMarkdownLanguage(language);

  useEffect(() => {
    if (copyStatus === "idle") return;
    const timeout = window.setTimeout(() => setCopyStatus("idle"), 1800);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <figure className="c-markdown-code" data-language={normalizedLanguage ?? "text"}>
      <figcaption className="c-markdown-code__toolbar">
        <span>{languageLabel(language)}</span>
        {copyEnabled ? (
          <button type="button" className="c-markdown-code__copy" onClick={copyCode}>
            {copyStatus === "copied" ? "Copied" : copyStatus === "failed" ? "Copy failed" : "Copy code"}
          </button>
        ) : null}
      </figcaption>
      {normalizedLanguage ? (
        <Highlight theme={MARKDOWN_CODE_THEME} code={code.replace(/\n$/, "")} language={normalizedLanguage}>
          {({ className, tokens, getLineProps, getTokenProps }) => (
            <pre className={`${className} c-markdown-code__pre`}>
              <code>
                {tokens.map((line, lineIndex) => (
                  <span {...getLineProps({ line })} key={lineIndex} className="c-markdown-code__line">
                    {line.map((token, tokenIndex) => <span {...getTokenProps({ token })} key={tokenIndex} />)}
                    {"\n"}
                  </span>
                ))}
              </code>
            </pre>
          )}
        </Highlight>
      ) : (
        <pre className="c-markdown-code__pre"><code>{code}</code></pre>
      )}
      <span className="u-visually-hidden" aria-live="polite">
        {copyStatus === "copied" ? "Code copied to clipboard." : copyStatus === "failed" ? "Code could not be copied." : ""}
      </span>
    </figure>
  );
}
