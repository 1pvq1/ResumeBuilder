import type { IResume } from "../../../domain/resume.types";

export const systemsProfile: IResume = {
  id: "systems",
  name: "Systems Engineer",
  about: {
    name: "Kenji Sato (Systems Role)",
    englishGivenName: "Kenji",
    englishMiddleName: "",
    englishFamilyName: "Sato",
    englishPreferredName: "",
    englishNameStyle: "east-asia",
    title: "Systems Engineer | Automation, Observability, and Reliability",
    description:
      "Systems-oriented engineer focused on environment reliability, service automation, deployment discipline, and production troubleshooting. Strong interest in simplifying operations through scripting, instrumentation, and repeatable platform workflows.",
    email: "systems@example.com",
    github: "https://github.com/sample-systems",
    phone: "+81 901 234 5678",
    avatar: "/assets/icons/avatar.png",
  },
  skills: [
    {
      group: "Systems & Platform",
      items: [
        {
          title: "Infrastructure Operations",
          list: ["Linux", "Docker", "Nginx", "Systemd", "Networking"],
          description: [
            "Maintains service environments, traffic paths, and deployment foundations with a strong emphasis on clarity and repeatability.",
          ],
        },
        {
          title: "Automation",
          list: ["Shell", "Python", "CI/CD", "Scheduled Jobs", "Provisioning"],
          description: [
            "Replaces manual platform chores with scripts and pipelines that improve consistency across environments.",
          ],
        },
      ],
    },
    {
      group: "Reliability & Support",
      items: [
        {
          title: "Observability",
          list: ["Logs", "Metrics", "Tracing", "Alerting", "Runbooks"],
          description: [
            "Builds practical monitoring and incident context so teams can find, explain, and fix failures quickly.",
          ],
        },
        {
          title: "Operational Hardening",
          list: ["Backups", "Access Control", "Patch Planning", "Capacity Review", "SLA Support"],
          description: [
            "Treats routine maintenance and access hygiene as core system engineering responsibilities rather than afterthoughts.",
          ],
        },
      ],
    },
  ],
  certificates: [
    {
      name: "Linux Systems Administration Certificate",
      org: "Linux Foundation Training",
      time: "2025",
    },
  ],
  projects: [
    {
      title: "Service Reliability Dashboard",
      time: "2025",
      tech: "Python + Prometheus + Grafana + Docker",
      repoUrl: "https://github.com/sample-systems/reliability-dashboard",
      summary: "Built an operational dashboard for service uptime, queue health, and host resource visibility.",
      contribution: [
        "Created collection scripts and dashboard panels tailored to deployment, batch, and API support workflows.",
        "Defined alert thresholds and concise runbook links so routine incidents were faster to triage.",
      ],
    },
    {
      title: "Environment Bootstrap Toolkit",
      time: "2024",
      tech: "Shell + Python + Docker Compose",
      repoUrl: "https://github.com/sample-systems/environment-bootstrap-toolkit",
      summary: "Developed a repeatable toolkit for local and staging environment setup across multiple internal services.",
      contribution: [
        "Standardized service startup, secrets templates, and environment validation steps for onboarding and support.",
        "Reduced setup drift by encoding network, storage, and dependency checks into a single workflow.",
      ],
    },
  ],
  experience: [
    {
      company: "Helix Infrastructure Team",
      role: "Systems Engineer",
      time: "2024.03 – 2026.02",
      summary: "Supported internal platforms and service environments with a focus on automation and reliability.",
      details: [
        "Maintained deployment paths, reverse proxy configurations, and recurring operational scripts for business services.",
        "Improved incident response quality by tightening dashboard coverage, alert wording, and escalation context.",
        "Partnered with application teams on capacity, patching, and post-incident follow-up work.",
      ],
    },
    {
      company: "University Network Center",
      role: "Systems Support Engineer",
      time: "2022.09 – 2024.02",
      summary: "Handled day-to-day support and automation tasks for campus service environments.",
      details: [
        "Authored scripts for health checks, storage monitoring, and basic account maintenance.",
        "Supported service uptime and documentation efforts across shared Linux hosts and internal tools.",
      ],
    },
  ],
  education: [
    {
      school: "Some University",
      major: "Network Engineering",
      degree: "Bachelor",
      time: "2021.09 - 2025.06",
      details: [
        "Relevant study: Computer Networks, Operating Systems, Information Security, and Distributed Systems.",
        "Completed hands-on labs covering service deployment, routing, and host monitoring fundamentals.",
      ],
    },
  ],
  footer: {
    description: "© 2026 Kenji Sato · Systems Resume",
  },
};
