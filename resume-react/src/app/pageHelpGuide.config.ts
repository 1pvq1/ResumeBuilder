import type { AppLocale } from "./preferences/types";
import { getAppUiStrings } from "./i18n/appStrings";

interface PageHelpContent {
  title: string;
  tips: string[];
}

export function getPageHelpContent(pathname: string, locale: AppLocale = "en") {
  const strings = getAppUiStrings(locale);
  const defaultGuide: PageHelpContent = {
    title: strings.pageHelpDefaultTitle,
    tips: strings.pageHelpDefaultTips,
  };

  const guideBySection: Array<{ match: (value: string) => boolean; content: PageHelpContent }> = [
    {
      match: (value) => value === "/",
      content: {
        title: strings.pageHelpHomeTitle,
        tips: strings.pageHelpHomeTips,
      },
    },
    {
      match: (value) => value.startsWith("/resume"),
      content: {
        title: strings.pageHelpResumeTitle,
        tips: strings.pageHelpResumeTips,
      },
    },
    {
      match: (value) => value.startsWith("/blog"),
      content: {
        title: strings.pageHelpBlogTitle,
        tips: strings.pageHelpBlogTips,
      },
    },
    {
      match: (value) => value.startsWith("/portfolio"),
      content: {
        title: strings.pageHelpPortfolioTitle,
        tips: strings.pageHelpPortfolioTips,
      },
    },
    {
      match: (value) => value.startsWith("/showcase"),
      content: {
        title: strings.pageHelpShowcaseTitle,
        tips: strings.pageHelpShowcaseTips,
      },
    },
  ];

  return guideBySection.find((guide) => guide.match(pathname))?.content ?? defaultGuide;
}
