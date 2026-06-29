interface PageHelpContent {
  title: string;
  tips: string[];
}

const defaultGuide: PageHelpContent = {
  title: "Using this page",
  tips: [
    "Use the top navigation to move between platform sections.",
    "Open Settings for theme, layout, and motion preferences.",
    "Use View or Edit mode from the utility rail when authoring tools are available.",
  ],
};

const guideBySection: Array<{ match: (pathname: string) => boolean; content: PageHelpContent }> = [
  {
    match: (pathname) => pathname === "/",
    content: {
      title: "Home tips",
      tips: [
        "Scan featured work first, then jump into Resume, Blog, Portfolio, or Showcase for detail.",
        "Use Settings to tune density, surfaces, and motion without changing content.",
      ],
    },
  },
  {
    match: (pathname) => pathname.startsWith("/resume"),
    content: {
      title: "Resume tips",
      tips: [
        "Choose the profile that matches the target audience before opening a resume.",
        "Use Edit mode in development builds to access authoring flows.",
      ],
    },
  },
  {
    match: (pathname) => pathname.startsWith("/blog"),
    content: {
      title: "Blog tips",
      tips: [
        "Filter by category or tag to narrow chronology quickly.",
        "Open Edit mode before managing local Markdown entries.",
      ],
    },
  },
  {
    match: (pathname) => pathname.startsWith("/portfolio"),
    content: {
      title: "Portfolio tips",
      tips: [
        "Review project summaries first, then follow links for deeper technical context.",
        "Use the theme controls to compare how work cards read across presentation styles.",
      ],
    },
  },
  {
    match: (pathname) => pathname.startsWith("/showcase"),
    content: {
      title: "Showcase tips",
      tips: [
        "Use Showcase for curated case-study narratives, then jump to Portfolio for the full project record.",
        "Follow the related Blog and Resume links inside each story to gather deeper technical and role-specific context.",
      ],
    },
  },
];

export function getPageHelpContent(pathname: string) {
  return guideBySection.find((guide) => guide.match(pathname))?.content ?? defaultGuide;
}
