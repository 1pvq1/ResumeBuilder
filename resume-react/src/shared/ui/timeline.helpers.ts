import type { CyberpunkTimelineItem } from "./timeline.types";

export function getTimelineItemId(item: CyberpunkTimelineItem, index: number) {
  const source = item.id ?? `${item.title}-${item.meta ?? item.subtitle ?? index}`;
  const normalized = source.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return `timeline-item-${normalized || index}`;
}

export function hasTimelineDetails(item: CyberpunkTimelineItem) {
  return Boolean(item.body || item.details?.length);
}
