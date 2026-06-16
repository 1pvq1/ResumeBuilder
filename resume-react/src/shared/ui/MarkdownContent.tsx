import ReactMarkdown from "react-markdown";
import styles from "./MarkdownContent.module.css";

export default function MarkdownContent({ content }: { content: string }) {
  return (
    <div className={styles.content}>
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
