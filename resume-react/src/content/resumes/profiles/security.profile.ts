import type { IResume } from "../../../domain/resume.types";

export const securityProfile: IResume = {
  id: "security",
  name: "Security Edition",
  about: {
    name: "Amina Yusuf (Security Role)",
    englishGivenName: "Amina",
    englishMiddleName: "",
    englishFamilyName: "Yusuf",
    englishPreferredName: "",
    englishNameStyle: "east-asia",
    title: "Security Researcher | Penetration Testing Engineer",
    description: "Solid security theory foundation, extensive hands-on experience, and security tool development skills. Passionate about technology research; able to independently conduct security audits, penetration testing, and vulnerability analysis. Open to hybrid work mode.",
    email: "security@example.com",
    github: "https://github.com/sample-security",
    phone: "+44 770 090 0123",
    avatar: "/assets/icons/avatar.png"
  },
  skills: [
    {
      group: "Penetration Testing",
      items: [
        {
          title: "Information Gathering",
          list: ["Nmap", "Masscan", "Gobuster", "Subfinder", "Shodan"],
          description: [
            "Proficient with Nmap for port scanning, service identification, and version detection.",
            "Mastered Masscan's high-speed scanning for large-scale asset discovery and rapid reconnaissance.",
            "Able to leverage OSINT toolchains and automation scripts to infer potential attack surfaces and service vulnerabilities."
          ]
        },
        {
          title: "Vulnerability Scanning",
          list: ["AWVS", "Nessus", "OpenVAS", "Hydra", "Nuclei"],
          description: [
            "Use AWVS for web vulnerability scanning, with manual verification to eliminate false positives and confirm deep risks.",
            "Use Nessus/OpenVAS for host and service vulnerability scanning, helping identify system baseline defects.",
            "Use Hydra/Nuclei for rapid vulnerability orchestration scanning, with custom YAML detection module support."
          ]
        },
        {
          title: "Vulnerability Exploitation",
          list: ["BurpSuite", "SQLMap", "Metasploit", "ysoserial", "marshalsec"],
          description: [
            "Proficient with BurpSuite for traffic capture, replay, injection testing, and custom plugin development.",
            "Automate SQL injection exploitation with SQLMap, with manual injection skills and WAF bypass strategies.",
            "Mastered common deserialization exploit chains (Java/PHP/.NET) and memory shell injection techniques."
          ]
        }
      ]
    },
    {
      group: "Reverse Engineering & Analysis",
      items: [
        {
          title: "Reverse Engineering & Debugging",
          list: ["IDA Pro", "Ghidra", "x64dbg", "winDbg", "Cutter"],
          description: [
            "Mastered static analysis and dynamic debugging techniques for Windows and Linux binaries.",
            "Proficient with strace, ltrace, objdump, and readelf to analyze Linux ELF program behavior.",
            "Able to perform basic unpacking, disassembly, and reverse logic analysis on malicious samples."
          ]
        },
        {
          title: "Mobile Security",
          list: ["JADX", "Apktool", "Frida", "Smali"],
          description: [
            "Familiar with Android reverse engineering using JADX/Apktool, able to analyze Smali source structure.",
            "Proficient in writing Frida injection scripts for dynamic hooking, intercepting sensitive APIs and data flows."
          ]
        }
      ]
    },
    {
      group: "Security Development",
      items: [
        {
          title: "Security Tool Development",
          list: ["C", "Python", "Go", "Shell Scripts"],
          description: [
            "C system-level programming with knowledge of memory management, network sockets, and multi-threading.",
            "Write batch vulnerability discovery PoCs, automated log analysis, and crawler scripts using Python/Go."
          ]
        },
        {
          title: "Security Engineering",
          list: ["Secure Development Lifecycle (SDL)", "OWASP Top 10 Protection", "Security Auditing"],
          description: [
            "Familiar with SDL process, able to mitigate privilege escalation and injection vulnerabilities from the architecture and coding stages.",
            "Familiar with common code auditing techniques, able to review business logic vulnerabilities through white-box methods."
          ]
        }
      ]
    }
  ],
  certificates: [
    {
      name: "Certified Information Security Professional (CISP)",
      org: "China Information Security Evaluation Center",
      time: "2024",
      id: "CISP-2024-XXXX"
    },
    {
      name: "Offensive Security Certified Professional (OSCP)",
      org: "Offensive Security",
      time: "2025",
      id: "OSCP-XXXXX"
    }
  ],
  projects: [
    {
      title: "One-Click Automated Mobile Security Analysis Tool",
      time: "2024 – Ongoing",
      tech: "Python + Frida + ADB",
      summary: "Developed an automated security analysis tool for mobile applications, improving security testing efficiency.",
      contribution: [
        "Integrated JADX for APK automated decompilation, identifying sensitive APIs, domains, and data leakage.",
        "Implemented dynamic hooking with Frida to monitor runtime application behavior and network interaction data flows.",
        "Built an ADB interaction controller for automated app installation, permission granting, and log collection.",
        "Improved security detection efficiency by over 50% compared to conventional manual decompilation and debugging workflows."
      ]
    },
    {
      title: "Intranet Lateral Movement & Automated Audit Platform",
      time: "2025",
      tech: "Go + Nuclei + MSF RPC",
      summary: "Designed and developed an intranet asset discovery and vulnerability scan scheduling platform with cluster scan control.",
      contribution: [
        "Led platform architecture design and protocol customization, building a high-performance scan scheduling core in Go.",
        "Integrated Metasploit RPC and Nuclei API to automatically trigger exploit delivery upon vulnerability discovery.",
        "Designed multi-tier proxy routing for isolated network environments to ensure stable scan traffic transmission."
      ]
    }
  ],
  experience: [
    {
      company: "xxx xxx xxx Co., Ltd. (Intern)",
      role: "Penetration Testing Engineer",
      time: "2024.07 – 2024.09",
      summary: "Participated in system-level development and security testing projects, responsible for perimeter vulnerability discovery, risk assessment, and report writing.",
      details: [
        "Conducted penetration testing on the company's web applications and intranet using BurpSuite, Xray, and Nmap, discovering multiple high-severity vulnerabilities and assisting remediation.",
        "Contributed to the internal security tool component library, optimizing the scan output log display logic.",
        "Independently authored security test reports with actionable protection recommendations targeting privilege escalation and weak credentials."
      ]
    },
    {
      company: "xxx Technology Team (Campus)",
      role: "Core Security Research Member",
      time: "2023.09 – 2025.06",
      summary: "Member of a campus security research team, responsible for vulnerability analysis, reverse engineering, and red-team exercise support.",
      details: [
        "Represented the team in multiple university-level red-team exercises, primarily responsible for exploit chain construction and lateral movement.",
        "Analyzed malicious samples using IDA and Ghidra, authored technical analysis documents, and led team knowledge-sharing sessions.",
        "Developed an automated subdomain and adjacent-host port collection tool, reducing early reconnaissance time by 40%."
      ]
    }
  ],
  education: [
    {
      school: "Some University",
      major: "Information Security",
      degree: "Bachelor",
      time: "2021.09 - 2025.06",
      details: [
        "Major courses: Network Security Protocols, Cryptography Fundamentals, Reverse Engineering Principles, Operating Systems.",
        "Won First Prize in provincial information security skills competitions multiple times; achieved outstanding results in red-team challenges representing the school."
      ]
    }
  ],
  footer: {
    description: "© 2026 Amina Yusuf · v2 · Security Resume"
  }
};
