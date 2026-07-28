import { useState } from "react";
import { getTimelineItemId, hasTimelineDetails } from "./timeline.helpers";
import type { CyberpunkTimelineItem, TimelineAppearance, TimelineDetailsMode } from "./timeline.types";

export type { CyberpunkTimelineItem, TimelineAppearance, TimelineDetailsMode } from "./timeline.types";

type CyberpunkTimelineAttributeMap = Record<string, string | undefined>;

export default function CyberpunkTimeline({
  items,
  detailsMode,
  appearance,
  getHeaderProps,
  getSubtitleProps,
  getBodyProps,
  getDetailsProps,
}: {
  items: CyberpunkTimelineItem[];
  detailsMode?: TimelineDetailsMode;
  appearance?: TimelineAppearance;
  getHeaderProps?: (item: CyberpunkTimelineItem, index: number) => CyberpunkTimelineAttributeMap;
  getSubtitleProps?: (item: CyberpunkTimelineItem, index: number) => CyberpunkTimelineAttributeMap;
  getBodyProps?: (item: CyberpunkTimelineItem, index: number) => CyberpunkTimelineAttributeMap;
  getDetailsProps?: (item: CyberpunkTimelineItem, index: number) => CyberpunkTimelineAttributeMap;
}) {
  const [expandedItemIds, setExpandedItemIds] = useState<Set<string>>(() => new Set());
  const resolvedDetailsMode = detailsMode ?? appearance?.detailsMode ?? "expanded";

  return (
    <ol
      className="c-timeline"
      data-details-mode={resolvedDetailsMode}
      data-cp-timeline={appearance?.presetId}
      data-cp-timeline-layout={appearance?.layoutId}
      data-cp-timeline-density={appearance?.densityId}
      data-cp-timeline-marker={appearance?.markerId}
      data-cp-timeline-connector={appearance?.connectorId}
      data-cp-timeline-motion={appearance?.motionId}
    >
      {items.map((item, index) => {
        const itemId = getTimelineItemId(item, index);
        const detailsId = `${itemId}-details`;
        const detailsAvailable = hasTimelineDetails(item);
        const collapsible = resolvedDetailsMode === "collapsible" && detailsAvailable;
        const expanded = resolvedDetailsMode === "expanded" || expandedItemIds.has(itemId);

        function toggleDetails() {
          setExpandedItemIds((current) => {
            const next = new Set(current);
            if (next.has(itemId)) next.delete(itemId);
            else next.add(itemId);
            return next;
          });
        }

        return (
          <li key={itemId} className={`c-timeline__item${detailsAvailable ? " c-timeline__item--has-details" : ""}`}>
            <div className="c-timeline__marker" aria-hidden="true">
              <span className="c-timeline__marker-ring"><span className="c-timeline__dot" /></span>
              <span className="c-timeline__line" />
            </div>
            <article className="c-timeline__panel">
              <div className="c-timeline__header" {...getHeaderProps?.(item, index)}>
                <div className="c-timeline__heading">
                  <span className="c-timeline__index">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="c-timeline__title">{item.title}</h3>
                    {item.subtitle ? <p className="c-timeline__subtitle" {...getSubtitleProps?.(item, index)}>{item.subtitle}</p> : null}
                  </div>
                </div>
                {item.meta ? <span className="c-timeline__meta">{item.meta}</span> : null}
              </div>
              {collapsible ? (
                <button
                  type="button"
                  className="c-timeline__toggle"
                  aria-expanded={expanded}
                  aria-controls={detailsId}
                  onClick={toggleDetails}
                >
                  {expanded ? "Hide details" : "Show details"}
                </button>
              ) : null}
              {detailsAvailable && expanded ? (
                <div id={detailsId} className="c-timeline__details" {...getDetailsProps?.(item, index)}>
                  {item.body ? <p className="c-timeline__body" {...getBodyProps?.(item, index)}>{item.body}</p> : null}
                  {item.details?.length ? (
                    <ul className="c-timeline__list">
                      {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  ) : null}
                </div>
              ) : null}
              {item.footer ? <footer className="c-timeline__footer">{item.footer}</footer> : null}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
