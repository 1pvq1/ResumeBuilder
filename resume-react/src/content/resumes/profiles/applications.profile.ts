import type { IResume } from "../../../domain/resume.types";

export const applicationsProfile: IResume = {
  id: "applications",
  name: "Applications Engineer",
  about: {
    name: "Priya Shah (Applications Role)",
    englishGivenName: "Priya",
    englishMiddleName: "",
    englishFamilyName: "Shah",
    englishPreferredName: "",
    englishNameStyle: "international",
    title: "Applications Engineer | Product-Focused Full-Stack Developer",
    description:
      "Applications engineer focused on business software delivery, workflow design, and pragmatic full-stack execution. Comfortable owning product-facing features end to end, from interface implementation and API contracts to deployment support and day-two operations.",
    email: "apps@example.com",
    github: "https://github.com/sample-applications",
    phone: "+91 987 654 3210",
    avatar: "/assets/icons/avatar.png",
  },
  skills: [
    {
      group: "Product Application Delivery",
      items: [
        {
          title: "Front-End Applications",
          list: ["TypeScript", "React", "Vite", "State Management", "Design Systems"],
          description: [
            "Builds responsive product surfaces with reusable components, structured state, and clear data-fetching boundaries.",
          ],
        },
        {
          title: "Back-End Integration",
          list: ["Node.js", "FastAPI", "REST APIs", "PostgreSQL", "Authentication"],
          description: [
            "Implements application APIs, business workflows, and relational data paths for internal and customer-facing tools.",
          ],
        },
      ],
    },
    {
      group: "Operational Delivery",
      items: [
        {
          title: "Workflow Automation",
          list: ["Queues", "Cron Jobs", "CSV Imports", "Notifications", "Audit Logs"],
          description: [
            "Designs surrounding automation that turns feature work into dependable operational software.",
          ],
        },
        {
          title: "Product Quality",
          list: ["UAT", "Observability", "Feature Flags", "Release Notes", "Support Handoffs"],
          description: [
            "Bridges engineering and operations by making rollout, troubleshooting, and support visibility part of delivery.",
          ],
        },
      ],
    },
  ],
  certificates: [
    {
      name: "Full-Stack Product Engineering Certificate",
      org: "Open Source Engineering Alliance",
      time: "2025",
    },
  ],
  projects: [
    {
      title: "Operations Workflow Portal",
      time: "2025",
      tech: "React + TypeScript + FastAPI + PostgreSQL",
      repoUrl: "https://github.com/sample-applications/operations-workflow-portal",
      summary: "Built a browser-based workflow portal for approvals, ticket routing, and progress tracking across internal teams.",
      contribution: [
        "Shaped a reusable form and status component system that reduced duplication across approval screens.",
        "Defined API contracts and audit-log persistence for approval transitions, assignment changes, and export operations.",
        "Added CSV import support and notification hooks to reduce manual coordination overhead.",
      ],
    },
    {
      title: "Customer Success Toolkit",
      time: "2024",
      tech: "React + Node.js + PostgreSQL",
      repoUrl: "https://github.com/sample-applications/customer-success-toolkit",
      summary: "Created an internal application for customer onboarding checklists, risk flags, and handoff notes.",
      contribution: [
        "Delivered list, detail, and summary workflows optimized for fast browsing by account managers.",
        "Introduced feature-flagged rollout and instrumentation to validate workflow adoption before wider release.",
      ],
    },
  ],
  experience: [
    {
      company: "Atlas Workflow Systems",
      role: "Applications Engineer",
      time: "2024.05 – 2026.03",
      summary: "Built line-of-business web applications used by customer operations, delivery, and support teams.",
      details: [
        "Owned feature slices across UI, API, and database layers for workflow-heavy product modules.",
        "Worked closely with operations stakeholders to simplify approval, reconciliation, and status-reporting flows.",
        "Provided production support and issue reduction through auditability, observability, and safer release steps.",
      ],
    },
    {
      company: "Student Technology Center",
      role: "Full-Stack Developer",
      time: "2022.09 – 2024.04",
      summary: "Developed small internal applications and campus support tools with a focus on maintainability.",
      details: [
        "Shipped admin dashboards, basic reporting tools, and lightweight automation utilities for daily operations.",
        "Introduced API wrapper and component reuse conventions that reduced iteration cost across features.",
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
        "Relevant study: Software Project Management, Database Systems, Web Application Development, and Testing.",
        "Completed capstone work on business workflow orchestration and audit-friendly application design.",
      ],
    },
  ],
  footer: {
    description: "© 2026 Priya Shah · Applications Resume",
  },
};
