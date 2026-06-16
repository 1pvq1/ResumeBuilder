import { listBlogPosts } from "../blog";
import { listFeaturedProjects } from "../portfolio";
import { getResumeProfile, listResumeProfiles } from "../resumes";
import type { SiteProfile } from "../types";

const generalProfile = getResumeProfile("general");

if (!generalProfile) {
  throw new Error("General resume profile is required to build the site profile.");
}

export const siteProfile: SiteProfile = {
  name: generalProfile.about.name,
  tagline: "Personal platform for resume, portfolio, and technical writing",
  introduction: generalProfile.about.description,
  avatar: generalProfile.about.avatar,
  email: generalProfile.about.email,
  github: generalProfile.about.github,
  phone: generalProfile.about.phone,
  location: "China",
  links: [
    { label: "GitHub", href: generalProfile.about.github },
    { label: "Email", href: `mailto:${generalProfile.about.email}` },
  ],
};

export function getHomePageData() {
  return {
    siteProfile,
    resumeProfiles: listResumeProfiles(),
    featuredPosts: listBlogPosts().slice(0, 2),
    featuredProjects: listFeaturedProjects(),
  };
}
