const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);

export function safeMarkdownUrl(url: string) {
  const normalized = url.trim();
  if (!normalized) return "";
  const protocol = /^([a-z][a-z\d+.-]*):/i.exec(normalized)?.[1];
  if (!protocol) return normalized;
  return SAFE_PROTOCOLS.has(`${protocol.toLocaleLowerCase()}:`) ? normalized : "";
}
