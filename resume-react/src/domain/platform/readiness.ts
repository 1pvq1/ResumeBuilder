import type { ModuleId } from "./module";

export type ReadinessLevel = "empty" | "partial" | "ready" | "published-ready";
export type NotificationCategory = "sync" | "completion" | "quality" | "system";
export type ReadinessDimension = "authoring" | "publishing";
export type ReadinessIssueCategory = "missing-content" | "sync" | "quality" | "system";

export interface ReadinessIssue {
  id: string;
  moduleId: ModuleId;
  dimension: ReadinessDimension;
  category: ReadinessIssueCategory;
  level: ReadinessLevel;
  title: string;
  detail: string;
  route: string;
}

export interface ModuleReadiness {
  moduleId: ModuleId;
  label: string;
  authoringReadiness: ReadinessLevel;
  publishingReadiness: ReadinessLevel;
  issues: ReadonlyArray<ReadinessIssue>;
}

export interface NotificationItem {
  id: string;
  moduleId: ModuleId;
  category: NotificationCategory;
  title: string;
  detail: string;
  route: string;
  severity: "info" | "warning" | "action";
  relatedSuggestionId?: string;
}

export interface RelatedContentSummary {
  moduleId: ModuleId;
  totalCount: number;
  draftCount: number;
  publishedCount: number;
}
