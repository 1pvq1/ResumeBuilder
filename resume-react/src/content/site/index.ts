import { getResumeProfile, listFeaturedResumeProfiles } from "../resumes";
import type { SiteProfile } from "../types";

const generalProfile = getResumeProfile("general");

if (!generalProfile) {
  throw new Error("General resume profile is required to build the site profile.");
}

export const siteProfile: SiteProfile = {
  name: generalProfile.about.name,
  tagline: "An elegant technical platform for public signal, selected work, and thoughtful writing",
  introduction: generalProfile.about.description,
  avatar: generalProfile.about.avatar,
  email: generalProfile.about.email,
  github: generalProfile.about.github,
  phone: generalProfile.about.phone,
  location: "Earth",
  links: [
    { label: "GitHub", href: generalProfile.about.github },
    { label: "Email", href: `mailto:${generalProfile.about.email}` },
  ],
};

export function getHomePageData() {
  return {
    siteProfile,
    resumeProfiles: listFeaturedResumeProfiles(),
  };
}
