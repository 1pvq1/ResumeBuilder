// src/data/resume_dev.ts

export const resumeDev = {
  skills: [
    {
      group: "Programming Languages",
      items: [
        {
          title: "C# / .NET",
          list: ["C#", ".NET 8/9", "LINQ", "Async/Await", "MAUI"],
          description: [
            "Proficient in C# for desktop, cross-platform (.NET MAUI), and back-end service development.",
            "Mastered async/await programming model to build high-concurrency, high-performance server-side logic.",
            "Familiar with DI, configuration management, and logging in the .NET ecosystem.",
            "Experienced building cross-platform UIs, handling platform differences and multi-target adaptation."
          ]
        },
        {
          title: "Kotlin / Compose Multiplatform",
          list: ["Kotlin", "Compose Multiplatform", "Coroutines", "Ktor"],
          description: [
            "Proficient with Compose Multiplatform declarative UI, state management, and cross-platform component design.",
            "Capable of designing a unified multi-platform UI system, abstracting business logic for code reuse.",
            "Familiar with Kotlin coroutines model to build highly readable, scalable async logic.",
            "Experienced using Ktor to build lightweight server-side or local service communication modules."
          ]
        },
        {
          title: "TypeScript / React",
          list: ["TypeScript", "React", "Hooks", "Context", "MUI"],
          description: [
            "Proficient in TypeScript + React for component-based, modular front-end application development.",
            "Mastered Hooks, Context, and state management to build maintainable UIs.",
            "Experienced building themed, reusable component systems with MUI.",
            "Familiar with front-end tooling (Vite/Webpack), routing, API encapsulation, and performance optimization."
          ]
        },
        {
          title: "Python",
          list: ["Python", "FastAPI", "Requests", "AsyncIO"],
          description: [
            "Experienced in Python scripting, automation tooling, and data processing.",
            "Able to build lightweight back-end services with FastAPI, with API design and documentation skills.",
            "Proficient with Requests/aiohttp for network requests, web scraping, and async automation tasks.",
            "Experienced building CLI tools, scanners, and data processing scripts."
          ]
        }
      ]
    },
    {
      group: "Cross-Platform Development",
      items: [
        {
          title: "UI Development & Multi-Platform Adaptation",
          list: [".NET MAUI", "Compose Multiplatform", "React"],
          description: [
            "Capable of cross-platform architecture design, abstracting business logic for reuse across platforms.",
            "Familiar with MAUI's control system, dependency injection, platform-specific handling, and resource management.",
            "Proficient with Compose Multiplatform declarative UI, state management, and multi-platform adaptation strategies.",
            "Able to build a unified UI component library to improve interface consistency and maintainability."
          ]
        },
        {
          title: "Architecture & Engineering",
          list: ["Modular Design", "MVVM", "DI", "Component-based UI", "Multi-module Split"],
          description: [
            "Experienced in modular architecture design, splitting business logic into reusable, maintainable modules.",
            "Familiar with dependency injection (DI) and IoC containers to improve testability and extensibility.",
            "Proficient with MVVM pattern to build clear UI and business logic separation.",
            "Capable of cross-platform abstraction, encapsulating platform differences behind a unified interface.",
            "Able to design component-based UIs to improve consistency, maintainability, and scalability."
          ]
        }
      ]
    },
    {
      group: "Engineering Skills",
      items: [
        {
          title: "Software Engineering",
          list: ["Clean Architecture", "Modularization", "Testability", "Maintainability"],
          description: [
            "Strong architectural awareness, able to choose the appropriate pattern based on business scale.",
            "Familiar with Clean Architecture and layered design to build high-cohesion, low-coupling systems.",
            "Experienced with unit testing, interface segregation, and mocking techniques.",
            "Able to improve code maintainability and extensibility through abstraction and encapsulation."
          ]
        },
        {
          title: "Performance Optimization",
          list: ["Profiling", "Memory Optimization", "Async Optimization", "I/O Optimization"],
          description: [
            "Able to use profiling tools to analyze performance bottlenecks (CPU/Memory/I/O).",
            "Mastered async model optimization strategies to improve application responsiveness and throughput.",
            "Experienced with large-file processing, streaming, and caching strategies for performance optimization.",
            "Able to perform UI performance tuning for declarative UI frameworks (Compose / MAUI / React)."
          ]
        },
        {
          title: "Toolchain & Automation",
          list: ["Git", "CI/CD", "Selenium", "Script Automation"],
          description: [
            "Familiar with Git branching strategies, code review workflows, and team collaboration conventions.",
            "Experienced with CI/CD fundamentals to build automated build and release pipelines.",
            "Able to use Selenium for automated testing and web scraping.",
            "Experienced building automation scripts, toolchains, and developer productivity tools."
          ]
        }
      ]
    },
    {
      group: "Security Awareness (Developer Perspective)",
      items: [
        {
          title: "Secure Development",
          list: ["SDL", "Secure Coding", "Input Validation", "Access Control"],
          description: [
            "Familiar with SDL (Secure Development Lifecycle), able to identify potential risks during development.",
            "Familiar with common secure coding standards, preventing SQL injection, XSS, CSRF, and other vulnerabilities.",
            "Mastered input validation, access control, and sensitive data protection principles.",
            "Experienced with audit logging and anomaly monitoring to build secure, traceable systems."
          ]
        }
      ]
    },
    {
      group: "Machine Learning & Deep Learning Engineering",
      items: [
        {
          title: "LLM Application Development",
          list: ["LangChain", "OpenAI API", "Prompt Engineering", "RAG"],
          description: [
            "Experienced integrating LLMs into real-world projects, designing complete inference pipelines.",
            "Familiar with Prompt Engineering to build structured prompt templates that improve model consistency.",
            "Proficient with LangChain's chained calls, tool invocations, and document processing capabilities.",
            "Experienced with RAG (Retrieval-Augmented Generation) to build knowledge bases and vector search pipelines."
          ]
        },
        {
          title: "Machine Learning Fundamentals",
          list: ["scikit-learn", "Pandas", "NumPy"],
          description: [
            "Familiar with common ML workflows: data cleaning, feature engineering, model training, and evaluation.",
            "Able to build classification, clustering, and regression models with scikit-learn.",
            "Experienced with data processing and analysis tools (Pandas/NumPy) for preprocessing and visualization."
          ]
        },
        {
          title: "Deep Learning Fundamentals",
          list: ["PyTorch", "TensorFlow (basic)"],
          description: [
            "Familiar with fundamental deep learning concepts (CNN, RNN, Transformer) and common use cases.",
            "Able to build simple neural network models with PyTorch and perform training and inference.",
            "Basic model fine-tuning experience on small-scale datasets."
          ]
        },
        {
          title: "AI Engineering",
          list: ["FastAPI", "Model Deployment", "Inference Optimization"],
          description: [
            "Able to deploy model inference services using FastAPI, with API design and optimization skills.",
            "Mastered model serialization, loading, and inference pipelines to build reusable inference modules.",
            "Experienced integrating AI capabilities into existing systems (e.g., automated analysis, report generation)."
          ]
        }
      ]
    }
  ]
};
