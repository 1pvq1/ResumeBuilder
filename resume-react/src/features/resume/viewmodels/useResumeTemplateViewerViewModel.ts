import { getResumeProfile, normalizeResumeProfileId } from "../../../content/resumes";
import { toRenderableProfile } from "../mappers/resumeRender.mapper";

export function useResumeTemplateViewerViewModel(profileId?: string) {
  const normalizedProfileId = normalizeResumeProfileId(profileId);

  if (!normalizedProfileId) {
    return { redirectTo: "/resume" as const };
  }

  if (profileId && profileId !== normalizedProfileId) {
    return { redirectTo: `/resume/${normalizedProfileId}` };
  }

  const profile = getResumeProfile(normalizedProfileId);

  if (!profile) {
    return { redirectTo: "/resume" as const };
  }

  return {
    redirectTo: null,
    profile,
    resume: toRenderableProfile(profile),
  };
}
