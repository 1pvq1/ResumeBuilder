import { createContext } from "react";
import type {
  ContentSeedSuggestion,
  ModuleId,
  ModuleReadiness,
  NotificationItem,
  PortfolioDraft,
  ResumeDocument,
  ShowcaseDraft,
} from "@content/types";

export interface PlatformWorkspaceContextValue {
  resumeDocuments: readonly ResumeDocument[];
  portfolioDrafts: readonly PortfolioDraft[];
  showcaseDrafts: readonly ShowcaseDraft[];
  moduleReadiness: readonly ModuleReadiness[];
  notifications: readonly NotificationItem[];
  syncSuggestions: readonly ContentSeedSuggestion[];
  getModuleReadiness: (moduleId: ModuleId) => ModuleReadiness | null;
  acceptSuggestion: (suggestionId: string) => void;
  dismissSuggestion: (suggestionId: string) => void;
  deferSuggestion: (suggestionId: string) => void;
}

export const PlatformWorkspaceContext = createContext<PlatformWorkspaceContextValue | undefined>(undefined);
