import type { IResume } from "../../../domain/resume.types";

export const devProfile: IResume = {
  id: "dev",
  name: "Developer Edition",
  about: {
    name: "Lin An (Developer Role)",
    englishGivenName: "Lin",
    englishMiddleName: "",
    englishFamilyName: "An",
    englishPreferredName: "",
    englishNameStyle: "north-america",
    title: "Cross-Platform Software Engineer | AI Application Developer",
    description: "Solid software engineering foundation focused on cross-platform development (Compose Multiplatform / .NET MAUI) and LLM application chain engineering. Proficient in architecture design and performance optimization, with a strong emphasis on code quality and system security. Open to hybrid work mode.",
    email: "developer@example.com",
    github: "https://github.com/dev-architect",
    phone: "+86 138-1111-1111",
    avatar: "/assets/icons/avatar.png"
  },
  skills: [
    {
      group: "Programming Languages",
      items: [
        {
          title: "C# / .NET",
          list: ["C#", ".NET 8/9", "LINQ", "Async/Await", "MAUI"],
          description: [
            "Proficient in C# for desktop apps, cross-platform apps (.NET MAUI), and high-performance back-end service development.",
            "Mastered async/await programming model to build high-concurrency, low-latency business logic.",
            "Familiar with DI, configuration management, and logging in the enterprise .NET ecosystem."
          ]
        },
        {
          title: "Kotlin / Compose Multiplatform",
          list: ["Kotlin", "Compose Multiplatform", "Coroutines", "Ktor"],
          description: [
            "Proficient with Compose Multiplatform declarative UI, state management, and cross-platform component design.",
            "Familiar with Kotlin coroutines model to build highly responsive, non-blocking async logic.",
            "Experienced developing lightweight microservices or local service modules with Ktor."
          ]
        },
        {
          title: "TypeScript / React",
          list: ["TypeScript", "React 19", "Hooks", "Context", "MUI"],
          description: [
            "Proficient in TypeScript + React for front-end development, with experience building reusable style systems with MUI.",
            "Mastered React Hooks and Context, skilled at modular abstraction of UI state and events.",
            "Familiar with front-end tooling (Vite/ESLint), routing, and general API wrapper design."
          ]
        },
        {
          title: "Python",
          list: ["Python", "FastAPI", "Requests", "AsyncIO"],
          description: [
            "Experienced in Python scripting for data processing, automation tasks, and development tooling.",
            "Proficient with FastAPI to build async web APIs with clean RESTful design."
          ]
        }
      ]
    },
    {
      group: "Engineering & Architecture",
      items: [
        {
          title: "Software Engineering & Design Patterns",
          list: ["Clean Architecture", "MVVM", "DI / IoC", "Modular Design"],
          description: [
            "Strong architectural awareness, applying layered design (Clean Architecture) to build high-cohesion components.",
            "Proficient with MVVM architecture pattern for clear data flow and business interface control.",
            "Deep understanding of DI principles, reducing component coupling and improving module portability."
          ]
        },
        {
          title: "Performance Tuning & Optimization",
          list: ["Memory Profiling", "CPU Trace", "Streaming", "Async I/O"],
          description: [
            "Able to use profilers to trace CPU load and memory leaks, pinpointing resource consumption bottlenecks.",
            "Experienced with high-throughput scenarios including batch streaming of large datasets and file parsing pooling.",
            "Optimized Compose/React declarative UI repaint pipelines to reduce unnecessary re-renders."
          ]
        }
      ]
    },
    {
      group: "AI & Deep Learning Engineering",
      items: [
        {
          title: "LLM Application Development",
          list: ["LangChain", "OpenAI API", "RAG Retrieval", "Prompt Engineering"],
          description: [
            "Experienced integrating large language models into application layers, designing complete AI inference pipelines.",
            "Proficient with LangChain orchestration framework and RAG system vector database index construction.",
            "Skilled at structured prompt writing to improve model output consistency in specific generation scenarios."
          ]
        },
        {
          title: "Machine Learning & Deep Learning",
          list: ["PyTorch", "scikit-learn", "Pandas", "NumPy"],
          description: [
            "Proficient with common data processing packages (Pandas/NumPy) for cleaning, merging, and normalization.",
            "Familiar with training basic classification/regression models with scikit-learn and building simple neural networks with PyTorch."
          ]
        }
      ]
    },
    {
      group: "Security Development Awareness",
      items: [
        {
          title: "Secure Coding (SDL)",
          list: ["SDL Process", "OWASP Protection", "Input Sanitization", "Authentication"],
          description: [
            "Familiar with SDL (Secure Development Lifecycle), with coding habits that prevent SQL injection and XSS.",
            "Mastered security-based authentication, sensitive configuration encryption, and audit log persistence design."
          ]
        }
      ]
    }
  ],
  certificates: [
    {
      name: "National Computer Software Professional Qualification (Software Designer)",
      org: "Ministry of Industry and Information Technology",
      time: "2024"
    }
  ],
  projects: [
    {
      title: "Multi-Platform High-Performance File Parsing Platform",
      time: "2025",
      tech: "Kotlin + Compose Multiplatform + MVVM",
      summary: "Developed a high-performance multi-format file structure parsing and analysis platform supporting Windows and Android.",
      contribution: [
        "Led core architecture design using MVVM + shared KMP codebase, achieving 70% business logic reuse across platforms.",
        "Implemented a low-level streaming multi-format parser with chunked caching and async parsing, reducing memory usage by 30%.",
        "Built an adaptive declarative UI component library with unified theming and typography across all platforms.",
        "Used Ktor to set up an embedded LAN file transfer and sharing service, optimizing cross-device collaboration."
      ]
    },
    {
      title: "RAG-Based Local Code Security Review Assistant",
      time: "2025",
      tech: "Python + FastAPI + LangChain + PyTorch",
      summary: "Built a local code security review and refactoring suggestion assistant for developers.",
      contribution: [
        "Used LangChain RAG architecture to build a code knowledge retrieval library for semantic search and security vulnerability alerts.",
        "Used PyTorch to build a lightweight model fine-tuning validation framework for evaluating security review datasets.",
        "Developed high-performance async inference APIs with FastAPI, with concurrency throttling and caching, reducing average API latency by 25%.",
        "Implemented automatic identification of common security defects and automated patch generation early in the development lifecycle."
      ]
    }
  ],
  experience: [
    {
      company: "Shanxi Bochuang Trade Co., Ltd. (Intern)",
      role: "Full-Stack Developer",
      time: "2024.07 – 2024.09",
      summary: "Participated in upgrading and refactoring the back-office management system and writing internal development automation scripts.",
      details: [
        "Contributed to front-end migration to React 18 + MUI component architecture, extracting over ten reusable card and form layouts.",
        "Used FastAPI to wrap a batch automated job scheduling system, reducing manual deployment and execution monitoring overhead.",
        "Following SDL standards, sanitized backend API inputs and refactored file upload validation logic to resolve potential security risks."
      ]
    },
    {
      company: "Yunying Technology Team (Campus)",
      role: "Core Software Development Member",
      time: "2023.09 – 2025.06",
      summary: "Participated in architecture design and module development for multiple IT projects within the campus tech team.",
      details: [
        "Led cross-platform development of a campus activity service mini-app using Compose Multiplatform for client UI adaptation.",
        "Used Trace Profiling tools to optimize first-screen rendering and list scrolling performance, stabilizing frame rate at 60 FPS on low-end devices.",
        "Wrote project deployment CI/CD automation pipelines, standardizing Git branch commits and Pull Request review workflows."
      ]
    }
  ],
  education: [
    {
      school: "Some University",
      major: "Software Engineering",
      degree: "Bachelor",
      time: "2021.09 - 2025.06",
      details: [
        "Major courses: OOP, Software Architecture, Database Systems, Algorithm Analysis and Design, Operating Systems.",
        "Received multiple school-level scholarships and First Prize in the 'Outstanding Software Innovation Competition'."
      ]
    }
  ],
  footer: {
    description: "© 2026 Lin An · v2 · Developer Resume"
  }
};
