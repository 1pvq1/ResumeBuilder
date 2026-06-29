import {
  cyberpunkTimelineConnectorOptions,
  cyberpunkTimelineDensityOptions,
  cyberpunkTimelineDetailsOptions,
  cyberpunkTimelineLayoutOptions,
  cyberpunkTimelineMarkerOptions,
  cyberpunkTimelineMotionOptions,
  cyberpunkTimelineOptions,
} from "./config";
import type { PreferenceOption, TimelineAppearance } from "./types";

export interface TimelineControlDefinition<K extends keyof TimelineAppearance = keyof TimelineAppearance> {
  key: K;
  label: string;
  description: string;
  options: Array<PreferenceOption<TimelineAppearance[K]>>;
}

export const timelineAppearanceControls: TimelineControlDefinition[] = [
  { key: "presetId", label: "Timeline preset", description: "Curated visual shell for experience and history blocks.", options: cyberpunkTimelineOptions },
  { key: "layoutId", label: "Layout", description: "Use a single rail or alternate panels around a centered desktop rail.", options: cyberpunkTimelineLayoutOptions },
  { key: "densityId", label: "Density", description: "Adjust vertical rhythm and panel padding.", options: cyberpunkTimelineDensityOptions },
  { key: "markerId", label: "Marker", description: "Choose the node geometry along the timeline rail.", options: cyberpunkTimelineMarkerOptions },
  { key: "connectorId", label: "Connector", description: "Choose a solid, segmented, or illuminated rail.", options: cyberpunkTimelineConnectorOptions },
  { key: "detailsMode", label: "Details", description: "Show details directly or let readers expand each entry.", options: cyberpunkTimelineDetailsOptions },
];

export const timelineMotionControls: TimelineControlDefinition<"motionId">[] = [
  { key: "motionId", label: "Timeline motion", description: "Choose still, sweep, pulse, reveal, cascade, or data-flow choreography for timeline rails.", options: cyberpunkTimelineMotionOptions },
];
