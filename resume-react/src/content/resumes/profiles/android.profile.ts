import type { IResume } from "../../../domain/resume.types";

export const androidProfile: IResume = {
  id: "android",
  name: "Android Specialist",
  about: {
    name: "Mateo Garcia (Android Role)",
    englishGivenName: "Mateo",
    englishMiddleName: "",
    englishFamilyName: "Garcia",
    englishPreferredName: "",
    englishNameStyle: "hong-kong",
    title: "Android Engineer | Kotlin & Jetpack Compose Developer",
    description:
      "Android-focused engineer with strong Kotlin fundamentals, Jetpack component experience, and a practical approach to performance tuning, offline-first design, and release quality. Comfortable collaborating with design, backend, and QA teams to ship dependable mobile features.",
    email: "android@example.com",
    github: "https://github.com/sample-android",
    phone: "+34 612 345 678",
    avatar: "/assets/icons/avatar.png",
  },
  skills: [
    {
      group: "Android Engineering",
      items: [
        {
          title: "Kotlin & Jetpack",
          list: ["Kotlin", "Jetpack Compose", "Coroutines", "Flow", "Navigation"],
          description: [
            "Builds modular Android features with Compose, unidirectional state, and lifecycle-aware coroutine patterns.",
            "Uses Navigation, ViewModel, and Flow to keep feature logic stable across configuration and process changes.",
          ],
        },
        {
          title: "Platform APIs",
          list: ["Room", "WorkManager", "DataStore", "CameraX", "Foreground Services"],
          description: [
            "Implements offline caching, scheduled sync, device capability access, and long-running background tasks with modern Jetpack APIs.",
          ],
        },
      ],
    },
    {
      group: "Quality & Delivery",
      items: [
        {
          title: "Testing & Release",
          list: ["JUnit", "MockK", "UI Tests", "Crash Triage", "Play Console"],
          description: [
            "Maintains feature confidence through unit tests, targeted UI coverage, and structured crash analysis before rollout.",
          ],
        },
        {
          title: "Performance",
          list: ["Macrobenchmark", "LeakCanary", "Tracing", "Startup", "Recycler Optimization"],
          description: [
            "Profiles startup, scrolling, and memory regressions to keep Android experiences stable on mid-range devices.",
          ],
        },
      ],
    },
  ],
  certificates: [
    {
      name: "Android Developer Advanced Program",
      org: "JetBrains Academy",
      time: "2025",
    },
  ],
  projects: [
    {
      title: "Field Service Android Suite",
      time: "2025",
      tech: "Kotlin + Jetpack Compose + Room + WorkManager",
      repoUrl: "https://github.com/sample-android/field-service-suite",
      summary: "Built an Android application for field teams to complete offline inspection, media capture, and checklist workflows.",
      contribution: [
        "Designed an offline-first data layer with queued sync and conflict-safe local updates for poor-network job sites.",
        "Implemented a Compose-based dashboard and task detail flow that reduced navigation depth across daily operations.",
        "Integrated CameraX capture and WorkManager retry policies for dependable report uploads.",
      ],
    },
    {
      title: "Telemetry App Performance Console",
      time: "2024",
      tech: "Kotlin + Compose + Firebase + Macrobenchmark",
      repoUrl: "https://github.com/sample-android/mobile-telemetry-console",
      summary: "Created an internal Android observability console focused on startup, crash, and frame-drop diagnostics.",
      contribution: [
        "Added release-channel dashboards for crash clusters, cold-start trends, and device-segment stability.",
        "Automated macrobenchmark baselines and surfaced regressions before production rollout.",
      ],
    },
  ],
  experience: [
    {
      company: "Northbridge Mobile Lab",
      role: "Android Engineer",
      time: "2024.06 – 2026.03",
      summary: "Owned Android feature delivery for customer-facing service tools used by operations and support teams.",
      details: [
        "Built Compose-driven work-order, incident, and media workflows with clear state recovery for unstable networks.",
        "Improved cold-start and list rendering performance through trace-guided optimization and image pipeline cleanup.",
        "Coordinated release hardening with QA and backend teams to reduce post-release hotfix volume.",
      ],
    },
    {
      company: "Campus Innovation Studio",
      role: "Mobile Development Lead",
      time: "2022.09 – 2024.05",
      summary: "Led Android client work for student services and lightweight campus utility apps.",
      details: [
        "Established Kotlin coding conventions, branching discipline, and review checklists for the mobile subgroup.",
        "Introduced Compose component reuse patterns that shortened turnaround time for new screens.",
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
        "Focused coursework: Mobile Software Development, Operating Systems, Database Systems, and Human-Computer Interaction.",
        "Completed graduation work on resilient mobile sync architecture for intermittent-network environments.",
      ],
    },
  ],
  footer: {
    description: "© 2026 Mateo Garcia · Android Resume",
  },
};
