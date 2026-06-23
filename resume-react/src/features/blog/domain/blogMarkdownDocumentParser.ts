import { parseDocument, stringify } from "yaml";
import type { BlogMarkdownParseResult, BlogPost, BlogPostMetadata, BlogPostRecord } from "./blogPost";
import { BlogPostPolicy } from "./blogPostPolicy";

export class BlogMarkdownDocumentParser {
  private readonly policy: BlogPostPolicy;

  constructor(policy: BlogPostPolicy) {
    this.policy = policy;
  }

  parse(markdown: string): BlogMarkdownParseResult {
    const normalized = markdown.replace(/\r\n/g, "\n");
    if (!normalized.startsWith("---\n")) {
      return { document: null, error: "Start the document with YAML frontmatter delimited by ---." };
    }

    const closingIndex = normalized.indexOf("\n---\n", 4);
    if (closingIndex < 0) {
      return { document: null, error: "Close YAML frontmatter with --- before the Markdown body." };
    }

    const metadataSource = normalized.slice(4, closingIndex);
    const content = normalized.slice(closingIndex + 5).trim();
    const yaml = parseDocument(metadataSource, { prettyErrors: false });
    if (yaml.errors.length > 0) {
      return { document: null, error: "Frontmatter contains invalid YAML." };
    }

    const rawMetadata = yaml.toJS();
    if (!rawMetadata || typeof rawMetadata !== "object" || Array.isArray(rawMetadata)) {
      return { document: null, error: "Frontmatter must be a YAML object." };
    }

    const tags = readStringList(rawMetadata, "tags");
    if (!tags) {
      return { document: null, error: "Frontmatter tags must be a YAML list of strings." };
    }

    const metadata = this.policy.validateMetadata({
      title: readString(rawMetadata, "title"),
      summary: readString(rawMetadata, "summary"),
      date: readString(rawMetadata, "date"),
      categoryId: readString(rawMetadata, "category"),
      tags,
      coverImage: readOptionalString(rawMetadata, "coverImage"),
    });

    if (!metadata.value) {
      return { document: null, error: Object.values(metadata.errors)[0] ?? "Frontmatter is invalid." };
    }
    if (!content) {
      return { document: null, error: "Markdown body is required after frontmatter." };
    }

    return {
      document: {
        markdown: this.serialize(metadata.value, content),
        metadata: metadata.value,
        content,
      },
      error: null,
    };
  }

  serialize(metadata: BlogPostMetadata, content: string) {
    const frontmatter = stringify({
      title: metadata.title,
      summary: metadata.summary,
      date: metadata.date,
      category: metadata.categoryId,
      tags: metadata.tags,
      ...(metadata.coverImage ? { coverImage: metadata.coverImage } : {}),
    }).trimEnd();
    return `---\n${frontmatter}\n---\n\n${content.trim()}\n`;
  }

  toPost(record: BlogPostRecord): BlogPost | null {
    const result = this.parse(record.markdown);
    if (!result.document) return null;
    return {
      ...record,
      ...result.document.metadata,
      content: result.document.content,
      markdown: result.document.markdown,
      readingTime: this.policy.readingTime(result.document.content),
    };
  }
}

function readString(value: object, key: string) {
  const record = value as Record<string, unknown>;
  return typeof record[key] === "string" ? record[key] : "";
}

function readOptionalString(value: object, key: string) {
  const record = value as Record<string, unknown>;
  return typeof record[key] === "string" ? record[key] : undefined;
}

function readStringList(value: object, key: string): string[] | null {
  const record = value as Record<string, unknown>;
  return Array.isArray(record[key]) && record[key].every((item) => typeof item === "string") ? record[key] : null;
}
