import type { IResume } from "../../../domain/resume.types";

export const iosProfile: IResume = {
  id: "ios",
  name: "iOS Specialist",
  about: {
    name: "Sofia Rossi (iOS Role)",
    englishGivenName: "Sofia",
    englishMiddleName: "",
    englishFamilyName: "Rossi",
    englishPreferredName: "",
    englishNameStyle: "hong-kong",
    title: "iOS Engineer | SwiftUI Product Developer",
    description:
      "iOS engineer experienced in SwiftUI application delivery, API integration, accessibility-aware interface work, and release discipline. Focused on shipping polished product flows with maintainable architecture, clear ownership boundaries, and reliable observability.",
    email: "ios@example.com",
    github: "https://github.com/sample-ios",
    phone: "+39 333 123 4567",
    avatar: "/assets/icons/avatar.png",
  },
  skills: [
    {
      group: "iOS Product Development",
      items: [
        {
          title: "Swift & SwiftUI",
          list: ["Swift", "SwiftUI", "Combine", "Observation", "NavigationStack"],
          description: [
            "Builds composable SwiftUI screens with predictable state and reusable view models for product-scale features.",
            "Uses Combine and structured async flows to coordinate networking, cache refresh, and UI updates.",
          ],
        },
        {
          title: "Apple Platform APIs",
          list: ["URLSession", "Core Data", "UserNotifications", "Widgets", "Sign in with Apple"],
          description: [
            "Integrates common platform capabilities while keeping data, notification, and account flows explicit and testable.",
          ],
        },
      ],
    },
    {
      group: "Delivery Quality",
      items: [
        {
          title: "Testing & Release Operations",
          list: ["XCTest", "Snapshot Testing", "TestFlight", "Crash Reports", "App Store Connect"],
          description: [
            "Prepares features for staged release with targeted test coverage, beta validation, and structured issue follow-up.",
          ],
        },
        {
          title: "UI Quality",
          list: ["Accessibility", "Dynamic Type", "Design QA", "State Restoration"],
          description: [
            "Keeps screens production-ready across device sizes and input conditions with a strong emphasis on interface polish.",
          ],
        },
      ],
    },
  ],
  certificates: [
    {
      name: "Apple Platforms Fundamentals",
      org: "Apple Developer Academy",
      time: "2025",
    },
  ],
  projects: [
    {
      title: "Team Briefing iOS Client",
      time: "2025",
      tech: "SwiftUI + Combine + Core Data",
      repoUrl: "https://github.com/sample-ios/team-briefing-client",
      summary: "Developed an iOS briefing app for internal teams to track daily updates, critical notices, and on-call tasks.",
      contribution: [
        "Built feed, acknowledgment, and checklist flows with optimistic updates and local persistence.",
        "Implemented dynamic type support and VoiceOver-friendly interaction patterns for accessibility compliance.",
        "Added TestFlight feedback capture and crash follow-up routines during staged rollout.",
      ],
    },
    {
      title: "Customer Visit Companion",
      time: "2024",
      tech: "SwiftUI + URLSession + WidgetKit",
      repoUrl: "https://github.com/sample-ios/customer-visit-companion",
      summary: "Created a lightweight iPhone productivity app for meeting prep, follow-up notes, and quick task summaries.",
      contribution: [
        "Integrated summary widgets and reminder notifications for next-step visibility after customer visits.",
        "Reduced UI regression churn by establishing a reusable SwiftUI component set and preview-driven review workflow.",
      ],
    },
  ],
  experience: [
    {
      company: "Harbor Product Studio",
      role: "iOS Engineer",
      time: "2024.04 – 2026.02",
      summary: "Delivered iOS product features for operational efficiency and customer-facing communication workflows.",
      details: [
        "Owned SwiftUI implementation for multi-step forms, inbox experiences, and notification-driven task flows.",
        "Worked with backend and design partners to simplify network failure states and reduce interface edge-case bugs.",
        "Supported TestFlight cycles, release notes, and post-release issue review with structured triage habits.",
      ],
    },
    {
      company: "Campus Innovation Studio",
      role: "Apple Platform Developer",
      time: "2022.10 – 2024.03",
      summary: "Supported iOS prototypes and polished shipping features for campus-focused utilities.",
      details: [
        "Translated design concepts into small SwiftUI feature modules with reusable patterns for settings, forms, and dashboards.",
        "Documented interface review and accessibility checks for the student mobile team.",
      ],
    },
  ],
  education: [
    {
      school: "Some University",
      major: "Software Engineering",
      degree: "Bachelor",
      time: "2021.09 - 2025.06",
      details: [
        "Focused coursework: Software Architecture, Computer Networks, Interface Design, and Data Structures.",
        "Participated in product engineering labs centered on mobile usability and client architecture patterns.",
      ],
    },
  ],
  footer: {
    description: "© 2026 Sofia Rossi · iOS Resume",
  },
};
