import { BlogCommandService, type BlogCommandResult } from "../../application/BlogCommandService";
import { BlogQueryService } from "../../application/BlogQueryService";
import type { BlogPost, BlogPostInput } from "../../domain/blogPost";

export interface BlogEditorForm {
  title: string;
  summary: string;
  content: string;
  date: string;
  categoryId: string;
  tags: string;
  coverImage: string;
}

export class BlogEditorViewModel {
  private readonly queries: BlogQueryService;
  private readonly commands: BlogCommandService;

  constructor(
    queries: BlogQueryService,
    commands: BlogCommandService,
  ) {
    this.queries = queries;
    this.commands = commands;
  }

  load(postId: string | undefined) {
    return postId ? this.queries.findById(postId) : null;
  }

  toForm(post: BlogPost | null): BlogEditorForm {
    return {
      title: post?.title ?? "",
      summary: post?.summary ?? "",
      content: post?.content ?? "",
      date: post?.date ?? new Date().toISOString().slice(0, 10),
      categoryId: post?.categoryId ?? this.queries.listCategories()[0]?.id ?? "",
      tags: post?.tags.join(", ") ?? "",
      coverImage: post?.coverImage ?? "",
    };
  }

  categories() {
    return this.queries.listCategories();
  }

  save(postId: string | undefined, form: BlogEditorForm): BlogCommandResult {
    const input: BlogPostInput = {
      title: form.title,
      summary: form.summary,
      content: form.content,
      date: form.date,
      categoryId: form.categoryId,
      tags: form.tags.split(","),
      coverImage: form.coverImage,
    };
    return postId ? this.commands.update(postId, input) : this.commands.create(input);
  }
}
