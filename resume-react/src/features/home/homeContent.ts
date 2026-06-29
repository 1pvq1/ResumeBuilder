import type { SiteProfile } from "../../content/types";
import type { HomeContentPreferences } from "../../app/preferences/types";

export const DEFAULT_HOME_CONTACT_LEAD =
  "Building personal platforms, developer-facing experiences, and product systems with a strong emphasis on polish, clarity, and operational quality.";

function resolveText(override: string, fallback: string) {
  return override.trim() || fallback;
}

export function resolveHomeContent(siteProfile: SiteProfile, overrides: HomeContentPreferences) {
  return {
    tagline: resolveText(overrides.tagline, siteProfile.tagline),
    introduction: resolveText(overrides.introduction, siteProfile.introduction),
    contactLead: resolveText(overrides.contactLead, DEFAULT_HOME_CONTACT_LEAD),
  };
}
