import { BlogCommandService, type BlogCommandResult } from "../../application/BlogCommandService";
import { BlogQueryService } from "../../application/BlogQueryService";
import { BlogMarkdownDocumentParser } from "../../domain/blogMarkdownDocumentParser";
import type { BlogPost, BlogTemplate } from "../../domain/blogPost";
import type { BlogClock } from "../../domain/blogPostRepository";

export interface BlogEditorForm {
  markdown: string;
}

export class BlogEditorViewModel {
  private readonly queries: BlogQueryService;
  private readonly commands: BlogCommandService;
  private readonly parser: BlogMarkdownDocumentParser;
  private readonly templates: readonly BlogTemplate[];
  private readonly clock: BlogClock;

  constructor(
    queries: BlogQueryService,
    commands: BlogCommandService,
    parser: BlogMarkdownDocumentParser,
    templates: readonly BlogTemplate[],
    clock: BlogClock,
  ) {
    this.queries = queries;
    this.commands = commands;
    this.parser = parser;
    this.templates = templates;
    this.clock = clock;
  }

  load(postId: string | undefined) {
    return postId ? this.queries.findById(postId) : null;
  }

  toForm(post: BlogPost | null): BlogEditorForm {
    return { markdown: post?.markdown ?? this.blankMarkdown() };
  }

  preview(markdown: string) {
    return this.parser.parse(markdown);
  }

  listTemplates() {
    return [...this.templates];
  }

  findTemplate(templateId: string) {
    return this.templates.find((template) => template.id === templateId) ?? null;
  }

  save(postId: string | undefined, form: BlogEditorForm): BlogCommandResult {
    return postId ? this.commands.update(postId, form) : this.commands.create(form);
  }

  private blankMarkdown() {
    return `---\ntitle: Untitled post\nsummary: Add a concise summary.\ndate: "${this.clock.now().slice(0, 10)}"\ncategory: ${this.queries.listCategories()[0]?.id ?? ""}\ntags: []\n---\n\nStart writing in Markdown.\n`;
  }
}
