import type { ResumeSectionContentLayout } from "../../../content/types";

export interface RankedResumeCollectionItem<T> {
  item: T;
  sourceIndex: number;
  score: number;
}

export interface ResumeCollectionContent {
  text: Array<string | null | undefined>;
  listItemCount?: number;
  hasImage?: boolean;
}

export function scoreResumeCollectionContent({
  text,
  listItemCount = 0,
  hasImage = false,
}: ResumeCollectionContent): number {
  const textScore = text.reduce((score, value) => score + Math.min(value?.trim().length ?? 0, 400), 0);

  return textScore + listItemCount * 48 + (hasImage ? 96 : 0);
}

export function rankResumeCollectionItems<T>(
  items: T[],
  getScore: (item: T) => number,
): RankedResumeCollectionItem<T>[] {
  return items
    .map((item, sourceIndex) => ({ item, sourceIndex, score: getScore(item) }))
    .sort((left, right) => right.score - left.score || left.sourceIndex - right.sourceIndex);
}

export function getResumeCollectionLayoutClass(layout: Exclude<ResumeSectionContentLayout, "timeline">) {
  return `p-resume-collection--${layout}`;
}
