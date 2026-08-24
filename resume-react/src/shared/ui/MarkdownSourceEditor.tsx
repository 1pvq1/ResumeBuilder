import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { indentWithTab, redo as redoCommand, undo as undoCommand } from "@codemirror/commands";
import { markdown } from "@codemirror/lang-markdown";
import { searchKeymap } from "@codemirror/search";
import { Annotation, Compartment, EditorSelection, EditorState, Transaction, type Extension } from "@codemirror/state";
import { EditorView, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers } from "@codemirror/view";
import { minimalSetup } from "codemirror";
import { applyMarkdownFormat, type MarkdownFormatCommand } from "../lib/markdownFormatting";
import { markdownLivePreview } from "./markdownLivePreview.extension";

export interface MarkdownEditorStatus {
  readonly line: number;
  readonly column: number;
  readonly selectionLength: number;
}

export interface MarkdownSourceEditorHandle {
  readonly focus: () => void;
  readonly applyFormat: (command: MarkdownFormatCommand) => void;
  readonly undo: () => void;
  readonly redo: () => void;
}

export interface MarkdownSourceEditorProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly ariaLabel: string;
  readonly extensions?: readonly Extension[];
  readonly validationState?: "valid" | "invalid";
  readonly onSelectionChange?: (status: MarkdownEditorStatus) => void;
  readonly onSaveRequest?: () => void;
}

const EXTERNAL_VALUE_SYNC = Annotation.define<boolean>();
const EMPTY_EXTENSIONS: readonly Extension[] = [];
const MARKDOWN_EDITOR_THEME = EditorView.theme({
  ".cm-line span": {
    textDecoration: "none",
  },
});

const MarkdownSourceEditor = forwardRef<MarkdownSourceEditorHandle, MarkdownSourceEditorProps>(function MarkdownSourceEditor({
  value,
  onChange,
  ariaLabel,
  extensions = EMPTY_EXTENSIONS,
  validationState = "valid",
  onSelectionChange,
  onSaveRequest,
}, forwardedRef) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const initialValueRef = useRef(value);
  const extensionCompartmentRef = useRef(new Compartment());
  const onChangeRef = useRef(onChange);
  const onSelectionChangeRef = useRef(onSelectionChange);
  const onSaveRequestRef = useRef(onSaveRequest);

  useEffect(() => {
    onChangeRef.current = onChange;
    onSelectionChangeRef.current = onSelectionChange;
    onSaveRequestRef.current = onSaveRequest;
  }, [onChange, onSaveRequest, onSelectionChange]);

  useImperativeHandle(forwardedRef, () => ({
    focus() {
      viewRef.current?.focus();
    },
    applyFormat(command) {
      const view = viewRef.current;
      if (!view) return;
      const selection = view.state.selection.main;
      const result = applyMarkdownFormat(view.state.doc.toString(), { from: selection.from, to: selection.to }, command);
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: result.value },
        selection: EditorSelection.single(result.selection.from, result.selection.to),
        scrollIntoView: true,
      });
      view.focus();
    },
    undo() {
      const view = viewRef.current;
      if (view) undoCommand(view);
      view?.focus();
    },
    redo() {
      const view = viewRef.current;
      if (view) redoCommand(view);
      view?.focus();
    },
  }), []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const extensionCompartment = extensionCompartmentRef.current;
    const view = new EditorView({
      parent: host,
      state: EditorState.create({
        doc: initialValueRef.current,
        extensions: [
          minimalSetup,
          lineNumbers(),
          highlightActiveLine(),
          highlightActiveLineGutter(),
          markdown(),
          MARKDOWN_EDITOR_THEME,
          EditorView.lineWrapping,
          markdownLivePreview,
          keymap.of([
            ...searchKeymap,
            indentWithTab,
            {
              key: "Mod-s",
              preventDefault: true,
              run: () => {
                onSaveRequestRef.current?.();
                return true;
              },
            },
          ]),
          EditorView.contentAttributes.of({ "aria-label": ariaLabel, spellcheck: "false" }),
          EditorView.updateListener.of((update) => {
            const external = update.transactions.some((transaction) => transaction.annotation(EXTERNAL_VALUE_SYNC));
            if (update.docChanged && !external) onChangeRef.current(update.state.doc.toString());
            if (update.docChanged || update.selectionSet) reportSelection(update.view, onSelectionChangeRef.current);
          }),
          extensionCompartment.of(EMPTY_EXTENSIONS),
        ],
      }),
    });
    viewRef.current = view;
    reportSelection(view, onSelectionChangeRef.current);
    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, [ariaLabel]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view || view.state.doc.toString() === value) return;
    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert: value },
      selection: EditorSelection.cursor(0),
      annotations: [EXTERNAL_VALUE_SYNC.of(true), Transaction.addToHistory.of(false)],
    });
  }, [value]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({ effects: extensionCompartmentRef.current.reconfigure(extensions) });
  }, [extensions]);

  return <div className="c-markdown-source-editor" data-validation={validationState} ref={hostRef} />;
});

export default MarkdownSourceEditor;

function reportSelection(view: EditorView, callback: MarkdownSourceEditorProps["onSelectionChange"]) {
  if (!callback) return;
  const selection = view.state.selection.main;
  const line = view.state.doc.lineAt(selection.head);
  callback({
    line: line.number,
    column: selection.head - line.from + 1,
    selectionLength: Math.abs(selection.to - selection.from),
  });
}
