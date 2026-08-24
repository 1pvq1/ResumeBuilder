export type MarkdownFormatCommand =
  | "heading"
  | "bold"
  | "italic"
  | "link"
  | "quote"
  | "bullet-list"
  | "ordered-list"
  | "task-list"
  | "inline-code"
  | "code-block";

export interface MarkdownSelection {
  readonly from: number;
  readonly to: number;
}

export interface MarkdownFormatResult {
  readonly value: string;
  readonly selection: MarkdownSelection;
}

export function countMarkdownWords(markdown: string) {
  const text = markdown
    .replace(/^---[\s\S]*?---/m, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~`|{}-]/g, " ")
    .replaceAll("[", " ")
    .replaceAll("]", " ")
    .trim();
  return text ? text.split(/\s+/).length : 0;
}

export function applyMarkdownFormat(
  value: string,
  selection: MarkdownSelection,
  command: MarkdownFormatCommand,
): MarkdownFormatResult {
  const resolved = normalizeSelection(value, selection);

  switch (command) {
    case "heading":
      return prefixSelectedLines(value, resolved, () => "## ");
    case "quote":
      return prefixSelectedLines(value, resolved, () => "> ");
    case "bullet-list":
      return prefixSelectedLines(value, resolved, () => "- ");
    case "ordered-list":
      return prefixSelectedLines(value, resolved, (index) => `${index + 1}. `);
    case "task-list":
      return prefixSelectedLines(value, resolved, () => "- [ ] ");
    case "bold":
      return wrapSelection(value, resolved, "**", "**", "strong text");
    case "italic":
      return wrapSelection(value, resolved, "*", "*", "emphasized text");
    case "inline-code":
      return wrapSelection(value, resolved, "`", "`", "code");
    case "link":
      return createLink(value, resolved);
    case "code-block":
      return createCodeBlock(value, resolved);
  }
}

function normalizeSelection(value: string, selection: MarkdownSelection) {
  const from = Math.max(0, Math.min(selection.from, selection.to, value.length));
  const to = Math.max(from, Math.min(Math.max(selection.from, selection.to), value.length));
  return { from, to };
}

function wrapSelection(
  value: string,
  selection: MarkdownSelection,
  opening: string,
  closing: string,
  placeholder: string,
): MarkdownFormatResult {
  const selected = value.slice(selection.from, selection.to);
  const content = selected || placeholder;
  const replacement = `${opening}${content}${closing}`;
  return {
    value: replaceRange(value, selection, replacement),
    selection: {
      from: selection.from + opening.length,
      to: selection.from + opening.length + content.length,
    },
  };
}

function prefixSelectedLines(
  value: string,
  selection: MarkdownSelection,
  prefixForLine: (lineIndex: number) => string,
): MarkdownFormatResult {
  const blockFrom = value.lastIndexOf("\n", Math.max(0, selection.from - 1)) + 1;
  const nextBreak = value.indexOf("\n", selection.to);
  const blockTo = nextBreak < 0 ? value.length : nextBreak;
  const lines = value.slice(blockFrom, blockTo).split("\n");
  const replacement = lines.map((line, index) => `${prefixForLine(index)}${line}`).join("\n");
  return {
    value: `${value.slice(0, blockFrom)}${replacement}${value.slice(blockTo)}`,
    selection: { from: blockFrom, to: blockFrom + replacement.length },
  };
}

function createLink(value: string, selection: MarkdownSelection): MarkdownFormatResult {
  const selected = value.slice(selection.from, selection.to) || "link text";
  const replacement = `[${selected}](https://example.com)`;
  const urlStart = selection.from + selected.length + 3;
  return {
    value: replaceRange(value, selection, replacement),
    selection: { from: urlStart, to: urlStart + "https://example.com".length },
  };
}

function createCodeBlock(value: string, selection: MarkdownSelection): MarkdownFormatResult {
  const selected = value.slice(selection.from, selection.to) || "code";
  const leadingBreak = selection.from > 0 && value[selection.from - 1] !== "\n" ? "\n" : "";
  const trailingBreak = selection.to < value.length && value[selection.to] !== "\n" ? "\n" : "";
  const replacement = `${leadingBreak}\`\`\`text\n${selected}\n\`\`\`${trailingBreak}`;
  const contentFrom = selection.from + leadingBreak.length + "```text\n".length;
  return {
    value: replaceRange(value, selection, replacement),
    selection: { from: contentFrom, to: contentFrom + selected.length },
  };
}

function replaceRange(value: string, selection: MarkdownSelection, replacement: string) {
  return `${value.slice(0, selection.from)}${replacement}${value.slice(selection.to)}`;
}
