import { useMemo } from "react";
import { listResumeProfiles } from "../../content/resumes";
import { siteProfile } from "../../content/site";
import { useAppPreferences } from "../preferences/AppPreferencesProvider";
import { usePlatformWorkspace } from "../workspace/PlatformWorkspaceProvider";
import {
  getPlaceholderFamilyDefinition,
  listPlatformIdentityCandidates,
  placeholderFamilyDefinitions,
  resolvePlatformIdentity,
} from "./platformIdentity";

export function usePlatformIdentity() {
  const { identity } = useAppPreferences();
  const { resumeDocuments } = usePlatformWorkspace();

  return useMemo(() => {
    const resumeProfiles = listResumeProfiles();
    const candidates = listPlatformIdentityCandidates({
      customDisplayName: identity.customDisplayName,
      resumeDocuments,
      resumeProfiles,
    });
    const resumeCandidates = candidates.filter((candidate) =>
      candidate.source === "resume-draft" || candidate.source === "resume-template");
    const resolvedIdentity = resolvePlatformIdentity({
      preferences: identity,
      resumeDocuments,
      resumeProfiles,
      siteProfile,
    });

    return {
      candidates,
      resumeCandidates,
      placeholderFamilies: placeholderFamilyDefinitions,
      selectedPlaceholderFamily: getPlaceholderFamilyDefinition(identity.placeholderFamilyId),
      resolvedIdentity,
    };
  }, [identity, resumeDocuments]);
}
