import type { IResume } from "../../../domain/resume.types";

export const generalProfile: IResume = {
  id: "general",
  name: "General Edition",
  about: {
    name: "Alex Morgan",
    englishGivenName: "Alex",
    englishMiddleName: "",
    englishFamilyName: "Morgan",
    englishPreferredName: "",
    englishNameStyle: "international",
    title: "Software Developer | IT Systems Analyst",
    description: "Solid computer science foundation with cross-platform development experience and collaborative project skills. Eager to explore new technologies, detail-oriented and reliable, with strong communication skills. Open to hybrid and remote-friendly work arrangements.",
    email: "alex.morgan@example.com",
    github: "https://github.com/alex-morgan-general",
    phone: "+1 202 555 0101",
    avatar: "/assets/icons/avatar.png"
  },
  skills: [
    {
      group: "Application Development",
      items: [
        {
          title: "Front-End & Web Technologies",
          list: ["TypeScript", "React", "HTML5", "CSS3", "JavaScript"],
          description: [
            "Familiar with React and its core Hooks, routing, and foundational development skills for cross-browser compatible front-end code.",
            "Experienced with responsive design using Flexbox/Grid for scalable page layouts."
          ]
        },
        {
          title: "Desktop & Cross-Platform Development",
          list: ["C#", ".NET", "Kotlin", "Compose Multiplatform"],
          description: [
            "Familiar with OOP and C#/Kotlin, with experience writing cross-platform clients using Compose Multiplatform.",
            "Familiar with common software design patterns such as MVVM, Singleton, and Observer."
          ]
        }
      ]
    },
    {
      group: "System Analysis & Testing",
      items: [
        {
          title: "System Maintenance & Deployment",
          list: ["Linux", "Git", "Docker", "ADB"],
          description: [
            "Proficient with common Linux CLI commands for system status monitoring, log management, and process inspection.",
            "Mastered Git for version control and collaborative development, familiar with standard branching and release iteration workflows."
          ]
        },
        {
          title: "Testing & Security Auditing",
          list: ["Nmap", "BurpSuite", "Unit Testing"],
          description: [
            "Basic security awareness; able to perform functional security validation on common web inputs and file upload flows.",
            "Able to write unit tests alongside test cases to improve code quality and detect logic defects."
          ]
        }
      ]
    }
  ],
  certificates: [
    {
      name: "College English Test Band 6 (CET-6)",
      org: "Ministry of Education Examination Center",
      time: "2023"
    }
  ],
  projects: [
    {
      title: "Multi-Platform Collaborative Document Processing System",
      time: "2025",
      tech: "Kotlin + Compose + MVVM",
      summary: "Developed a cross-platform local document processing tool supporting batch format conversion and structured display.",
      contribution: [
        "Developed the client UI, optimizing responsive layout for consistent rendering across multiple resolutions.",
        "Participated in writing multi-threaded async file reading logic to improve first-screen load efficiency.",
        "Authored project documentation and planned front-end/back-end version interaction checkpoints to ensure smooth multi-platform deployment."
      ]
    },
    {
      title: "Campus Data Management & Automated Report Assistant",
      time: "2024",
      tech: "Python + Pandas + FastAPI",
      summary: "A lightweight management back-end developed for a tech community's daily operations, simplifying manual reporting and accounting workflows.",
      contribution: [
        "Used Pandas to write automated report merging scripts, reducing daily summary time by 70%.",
        "Provided a unified query API via FastAPI, deployed on the campus private cloud server.",
        "Responsible for module development and API testing, writing comprehensive test cases to validate business logic."
      ]
    }
  ],
  experience: [
    {
      company: "xxx Co., Ltd. (Intern)",
      role: "Software Testing & Development Assistant",
      time: "2024.07 – 2024.09",
      summary: "Participated in early-stage prototype reviews, wrote functional test scripts, and coordinated front-end integration.",
      details: [
        "Responsible for functional testing of the web system, writing and executing test cases, and promptly tracking defect status.",
        "Assisted the full-stack team in refactoring React style components, fixing multiple UX and compatibility issues.",
        "Authored user operation guides to help non-technical staff onboard the new system, reducing training time."
      ]
    },
    {
      company: "xxx Technology Team (Campus)",
      role: "IT Operations & Tech Lead",
      time: "2023.09 – 2025.06",
      summary: "Responsible for internal system operations, server environment configuration, and collaboration tooling.",
      details: [
        "Led development of an automated LAN health inspection script to alert on network and disk bottlenecks.",
        "Standardized code repository commit workflows, conducted regular code reviews, and shared modular refactoring best practices.",
        "Managed and configured the team's GitLab service, build server, and static documentation site."
      ]
    }
  ],
  education: [
    {
      school: "Some University",
      major: "Computer Science and Technology",
      degree: "Bachelor",
      time: "2021.09 - 2025.06",
      details: [
        "Major courses: Computer Networks, Data Structures, Software Engineering, Database Principles, Operating Systems.",
        "Served as class publicity officer and campus tech club leader; received multiple Outstanding Student Leader awards."
      ]
    }
  ],
  footer: {
    description: "© 2026 Alex Morgan · v2 · General Resume"
  }
};
