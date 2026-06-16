// src/data/resume.ts

export const resumeData = {
  about: {
    name: "Name: xxx",
    title: "Skills: Information | Testing | Analysis | Cross‑Platform Development",
    description: `xxx Bachelor graduate with solid security theory foundation, rich hands‑on experience and cross‑platform development skills.
Passionate about technology research.
Open to hybrid work mode.`,
    email: "Email: example@xxx.com",
    github: "Git repo: https://github.com/xxxxxx",
    phone: "Phone: +xx 1234567890",
    avatar: "/assets/icons/avatar.png"
  },

  skills: [
    {
      group: "Testing",
      items: [
        {
          title: "Information Gathering",
          list: ["Nmap", "Masscan", "Gobuster"],
          description: [
            "Proficient with Nmap for port scanning, service identification, and version detection.",
            "Experienced with Masscan's high‑speed scanning for large‑scale asset discovery.",
            "Able to infer potential attack surfaces and service weaknesses from scan results."
          ]
        },
        {
          title: "Vulnerability Scanning",
          list: ["AWVS", "Nessus", "OpenVAS", "Hydra", "Nuclei"],
          description: [
            "Use AWVS for web vulnerability scanning, complemented with manual verification for accuracy.",
            "Leverage Nessus/OpenVAS for service‑level vulnerability detection, identifying medium‑high risks.",
            "Perform password‑spraying with Hydra/Medusa, mastering common protocol brute‑force strategies.",
            "Batch scan with Nuclei, customizing templates per scenario."
          ]
        },
        {
          title: "Vulnerability Exploitation",
          list: ["BurpSuite", "SQLMap", "Metasploit", "ysoserial", "marshalsec"],
          description: [
            "Skilled with BurpSuite for capture, replay, brute‑force, traffic manipulation, and plugin extensions.",
            "Automate SQL injection exploitation with SQLMap, while mastering manual techniques.",
            "Utilize Metasploit for exploit development, payload generation, and session management.",
            "Familiar with common deserialization exploit chains across Java, PHP, .NET.",
            "Experienced with SSRF, XXE, SSTI, file‑upload attacks and manual exploitation methods."
          ]
        },
        {
          group: "Analysis",
          items: [
            {
              title: "Tools",
              list: ["winDbg"],
              description: [
                "Understand cutter analysis methods for lightweight reverse‑engineering, using strace, ltrace, objdump, readelf for Linux ELF binaries.",
                "Learning Android reverse engineering, proficient with JADX, apktool, and using Frida for dynamic injection, hooking, and API interception."
              ]
            }
          ]
        },
        {
          group: "Development Skills",
          items: [
            {
              title: "Programming Languages",
              list: ["C"],
              description: [
                "Proficient in C for system‑level programming, with solid knowledge of memory management, pointers, and data structures."
              ]
            },
            {
              title: "Development",
              list: ["Compose Multiplatform"],
              description: [
                "Capable of designing cross‑platform architectures, abstracting business logic for reuse across multiple platforms."
              ]
            },
            {
              title: "Engineering Skills",
              list: ["Modular Design", "Dependency Injection", "Component‑based UI", "Cross‑Platform Abstraction", "MVVM"],
              description: [
                "Experienced in modular architecture, breaking business logic into reusable, maintainable modules."
              ]
            }
          ]
        }
      ]
    }
  ],
  certificates: [] as { name: string; org?: string; time?: string; img?: string; id?: string }[],
  projects: [
    {
      title: "Testing Tool",
      time: "2024 – Ongoing",
      tech: "[Open Source]",
      summary: "Developed a testing tool.",
      contribution: [
        "Designed overall architecture, significantly reducing manual organization time."
      ]
    },
    {
      title: "Platform",
      time: "2025",
      tech: "C",
      summary: "Developed a platform application.",
      contribution: [
        "Designed overall architecture using MVVM and multi‑module decomposition.",
        "Implemented core file‑parsing module supporting multiple formats.",
        "Built a cross‑platform UI component library with unified theming and interaction logic.",
        "Optimized performance, increasing large‑file parsing speed by 40%."
      ]
    },
    {
      title: "Android Application",
      time: "2025",
      tech: "Python",
      summary: "Developed an Android analysis application.",
      contribution: [
        "Integrated JADX for APK reverse engineering, automatically extracting sensitive APIs, permissions, and network requests.",
        "Implemented dynamic hooking with Frida to monitor runtime behavior and sensitive data flow.",
        "Created automated scan rules covering WebView vulnerabilities, plaintext storage, and weak encryption.",
        "Built an ADB interaction module for automated installation, startup, and log collection.",
        "Achieved one‑click APK analysis, improving security detection efficiency by over 50%."
      ]
    }
  ],
  experience: [
    {
      company: "Shanxi Bochuang Trade Co., Ltd. (Intern)",
      role: "Penetration Testing Engineer",
      time: "2024.07 – 2024.09",
      summary: "Participated in development and security testing projects, responsible for vulnerability discovery, risk assessment, and report writing.",
      details: [
        "Conducted penetration testing on web applications using BurpSuite, Xray, Nmap, etc., discovering and validating multiple vulnerabilities.",
        "Contributed to UI component library for security products; performed internal network penetration testing, achieving lateral movement and privilege escalation.",
        "Authored security test reports with remediation recommendations and coordinated with development teams."
      ]
    },
    {
      company: "Yunying Technology Team (Campus)",
      role: "Security Research Member",
      time: "2023.09 – 2025.06",
      summary: "Member of a campus security research team, responsible for vulnerability analysis, reverse engineering, and red‑team exercises.",
      details: [
        "Participated in multiple red‑team exercises, constructing exploit chains and maintaining persistence.",
        "Analyzed malicious samples using IDA, Ghidra, and x64dbg for reverse‑engineering and debugging.",
        "Researched common attack techniques and authored technical documentation for knowledge sharing.",
        "Developed security tooling scripts for batch scanning, log analysis, and PoC generation, improving team testing efficiency and reducing manual effort."
      ]
    }
  ],
  education: [
    {
      school: "Some University",
      major: "xxxx",
      degree: "Bachelor",
      time: "xxxx",
      details: [
        "Major courses: xxx",
        "Participated in campus xxx team",
        "Multiple competition awards (xxx)"
      ]
    }
  ],
  footer: { description: "© 2025 xxx · v2" }
};