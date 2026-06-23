import type { ReactNode } from "react";

export type TimelineModuleId = "resume" | "blog";
export type TimelinePresetId = "node-link" | "checkpoint" | "arrow-strip" | "signal-rail";
export type TimelineLayoutId = "rail" | "alternating";
export type TimelineDensityId = "compact" | "comfortable" | "spacious";
export type TimelineMarkerId = "node" | "hex" | "diamond";
export type TimelineConnectorId = "solid" | "segmented" | "beam";
export type TimelineMotionId = "still" | "signal-sweep";
export type TimelineDetailsMode = "expanded" | "collapsible";

export interface TimelineAppearance {
  presetId: TimelinePresetId;
  layoutId: TimelineLayoutId;
  densityId: TimelineDensityId;
  markerId: TimelineMarkerId;
  connectorId: TimelineConnectorId;
  motionId: TimelineMotionId;
  detailsMode: TimelineDetailsMode;
}

export interface CyberpunkTimelineItem {
  id?: string;
  title: string;
  subtitle?: string;
  meta?: string;
  body?: string;
  details?: string[];
  footer?: ReactNode;
}
