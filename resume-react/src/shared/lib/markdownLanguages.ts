import type { Language } from "prism-react-renderer";

const LANGUAGE_ALIASES: Readonly<Record<string, Language>> = {
  bash: "bash",
  c: "c",
  cpp: "cpp",
  css: "css",
  html: "markup",
  java: "java",
  javascript: "javascript",
  js: "javascript",
  json: "json",
  jsx: "jsx",
  kotlin: "kotlin",
  kt: "kotlin",
  markdown: "markdown",
  md: "markdown",
  markup: "markup",
  python: "python",
  py: "python",
  shell: "bash",
  sh: "bash",
  sql: "sql",
  swift: "swift",
  text: "text",
  ts: "typescript",
  tsx: "tsx",
  typescript: "typescript",
  xml: "markup",
  yaml: "yaml",
  yml: "yaml",
};

export function normalizeMarkdownLanguage(language: string | undefined): Language | null {
  if (!language) return null;
  return LANGUAGE_ALIASES[language.trim().toLocaleLowerCase()] ?? null;
}

export function languageLabel(language: string | undefined) {
  const normalized = language?.trim().toLocaleLowerCase();
  if (!normalized) return "Plain text";
  const resolved = normalizeMarkdownLanguage(normalized);
  if (!resolved) return normalized.toLocaleUpperCase();
  if (resolved === "javascript") return "JavaScript";
  if (resolved === "typescript") return "TypeScript";
  if (resolved === "markup") return "HTML";
  if (resolved === "bash") return "Shell";
  return `${resolved.charAt(0).toLocaleUpperCase()}${resolved.slice(1)}`;
}
