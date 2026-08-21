import type { ReactNode } from "react";
import { classNames } from "../../../../shared/lib/classNames";
import type { ResumeSectionContentLayout } from "../../../../content/types";
import {
  getResumeCollectionLayoutClass,
  rankResumeCollectionItems,
} from "../../mappers/resumeCollectionLayout";

type CollectionLayout = Exclude<ResumeSectionContentLayout, "timeline">;

export default function ResumeCollectionLayout<T>({
  layout,
  items,
  getScore,
  renderItem,
  className,
}: {
  layout: CollectionLayout;
  items: T[];
  getScore: (item: T) => number;
  renderItem: (item: T, sourceIndex: number, itemClassName: string) => ReactNode;
  className?: string;
}) {
  const itemClassName = "p-resume-collection__item";

  if (layout !== "adaptive") {
    return (
      <div className={classNames("p-resume-collection", getResumeCollectionLayoutClass(layout), className)}>
        <div className="p-resume-collection__items">
          {items.map((item, sourceIndex) => renderItem(item, sourceIndex, itemClassName))}
        </div>
      </div>
    );
  }

  const rankedItems = rankResumeCollectionItems(items, getScore);
  const [lead, ...supportingItems] = rankedItems;
  const support = supportingItems.slice(0, 2);
  const remainder = supportingItems.slice(2);

  if (!lead) {
    return null;
  }

  return (
    <div className={classNames("p-resume-collection", "p-resume-collection--adaptive", className)}>
      <div className="p-resume-collection__adaptive-top">
        <div className="p-resume-collection__adaptive-lead">
          {renderItem(lead.item, lead.sourceIndex, itemClassName)}
        </div>
        {support.length ? (
          <div className="p-resume-collection__adaptive-support">
            {support.map(({ item, sourceIndex }) => renderItem(item, sourceIndex, itemClassName))}
          </div>
        ) : null}
      </div>
      {remainder.length ? (
        <div className="p-resume-collection__adaptive-remainder">
          {remainder.map(({ item, sourceIndex }) => renderItem(item, sourceIndex, itemClassName))}
        </div>
      ) : null}
    </div>
  );
}
