import type { Range } from "@codemirror/state";
import { Decoration, EditorView, ViewPlugin, type DecorationSet, type ViewUpdate } from "@codemirror/view";

export const markdownLivePreview = ViewPlugin.fromClass(class {
  decorations: DecorationSet;

  constructor(view: EditorView) {
    this.decorations = buildDecorations(view);
  }

  update(update: ViewUpdate) {
    if (update.docChanged || update.selectionSet || update.viewportChanged) {
      this.decorations = buildDecorations(update.view);
    }
  }
}, {
  decorations: (value) => value.decorations,
});

function buildDecorations(view: EditorView) {
  const document = view.state.doc;
  const activeLines = new Set(view.state.selection.ranges.map((range) => document.lineAt(range.head).number));
  const ranges: Range<Decoration>[] = [];
  let inFrontmatter = document.lines > 0 && document.line(1).text.trim() === "---";
  let inCodeFence = false;

  for (let lineNumber = 1; lineNumber <= document.lines; lineNumber += 1) {
    const line = document.line(lineNumber);
    const trimmed = line.text.trim();

    if (lineNumber > 1 && inFrontmatter && trimmed === "---") {
      inFrontmatter = false;
      continue;
    }
    if (trimmed.startsWith("```") || trimmed.startsWith("~~~")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (activeLines.has(lineNumber) || inFrontmatter || inCodeFence || !trimmed) continue;

    const heading = /^(#{1,6})\s+/.exec(line.text);
    if (heading) {
      ranges.push(Decoration.line({ class: `cm-live-heading cm-live-heading-${heading[1].length}` }).range(line.from));
      ranges.push(Decoration.mark({ class: "cm-markdown-punctuation" }).range(line.from, line.from + heading[0].length));
      continue;
    }

    const task = /^(\s*[-+*]\s+\[[ xX]\]\s+)/.exec(line.text);
    const ordered = /^(\s*\d+\.\s+)/.exec(line.text);
    const bullet = /^(\s*[-+*]\s+)/.exec(line.text);
    const quote = /^(\s*>+\s*)/.exec(line.text);
    const prefix = task ?? ordered ?? bullet ?? quote;
    if (prefix) {
      ranges.push(Decoration.line({ class: quote ? "cm-live-quote" : "cm-live-list" }).range(line.from));
      ranges.push(Decoration.mark({ class: "cm-markdown-punctuation" }).range(line.from, line.from + prefix[0].length));
    }

    addInlinePunctuation(ranges, line.from, line.text, prefix?.[0].length ?? 0);
  }

  return Decoration.set(ranges, true);
}

function addInlinePunctuation(
  ranges: Range<Decoration>[],
  lineFrom: number,
  text: string,
  skipBefore: number,
) {
  const punctuation = /(\*\*|__|~~|`)/g;
  for (const match of text.matchAll(punctuation)) {
    const index = match.index ?? 0;
    if (index < skipBefore) continue;
    ranges.push(Decoration.mark({ class: "cm-markdown-punctuation" }).range(lineFrom + index, lineFrom + index + match[0].length));
  }
}
