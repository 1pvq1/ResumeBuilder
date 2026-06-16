// src/presentation/components/common/MarkdownRenderer.tsx
import ReactMarkdown from "react-markdown";

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="markdown-body" style={{ lineHeight: 1.7 }}>
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
