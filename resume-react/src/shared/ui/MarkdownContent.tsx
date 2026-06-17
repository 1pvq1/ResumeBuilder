import ReactMarkdown from "react-markdown";

export default function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="c-markdown">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
