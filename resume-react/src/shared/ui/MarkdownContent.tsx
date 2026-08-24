import { useMemo } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { classNames } from "../lib/classNames";
import { safeMarkdownUrl } from "../lib/markdownUrls";
import MarkdownCodeBlock from "./MarkdownCodeBlock";

const MARKDOWN_PLUGINS = [remarkGfm];

export default function MarkdownContent({ content, className, codeBlockActions = true }: {
  readonly content: string;
  readonly className?: string;
  readonly codeBlockActions?: boolean;
}) {
  const components = useMemo<Components>(() => ({
    pre: ({ children }) => <>{children}</>,
    code: ({ className: codeClassName, children }) => {
      const language = /language-([\w-]+)/.exec(codeClassName ?? "")?.[1];
      const source = String(children);
      if (language || source.endsWith("\n")) {
        return <MarkdownCodeBlock code={source} language={language} copyEnabled={codeBlockActions} />;
      }
      return <code className={codeClassName}>{children}</code>;
    },
    a: ({ children, href, title }) => {
      const safeHref = safeMarkdownUrl(href ?? "");
      const external = /^(?:https?:)?\/\//i.test(safeHref);
      return <a href={safeHref || undefined} title={title} target={external ? "_blank" : undefined} rel={external ? "noreferrer noopener" : undefined}>{children}</a>;
    },
    img: ({ alt, src, title }) => <img alt={alt ?? ""} src={safeMarkdownUrl(src ?? "") || undefined} title={title} loading="lazy" decoding="async" />,
  }), [codeBlockActions]);

  return (
    <div className={classNames("c-markdown", className)}>
      <ReactMarkdown remarkPlugins={MARKDOWN_PLUGINS} components={components} urlTransform={safeMarkdownUrl}>{content}</ReactMarkdown>
    </div>
  );
}
