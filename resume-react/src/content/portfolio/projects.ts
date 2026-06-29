import type { IPortfolioItem } from "../../domain/portfolio.types";

export const mockProjects: IPortfolioItem[] = [
  {
    id: "cross-platform-file-analyzer",
    title: "Multi-Platform High-Performance File Parsing Platform",
    subtitle: "High-performance binary file parsing system based on KMP architecture",
    summary: "Designed and developed a unified client system supporting Windows/Android with high-performance streaming parsing for multiple large-file protocols.",
    time: "2025.01 - 2025.05",
    techStack: ["Kotlin", "Compose Multiplatform", "MVVM", "Ktor", "Coroutines"],
    githubUrl: "https://github.com/dev-architect/kmp-file-analyzer",
    images: ["/assets/portfolio/analyzer-main.svg"],
    heroImage: "/assets/portfolio/analyzer-main.svg",
    gallery: ["/assets/portfolio/analyzer-main.svg"],
    relatedPostSlugs: ["compose-multiplatform-practices"],
    recommendedResumeProfileIds: ["dev", "android", "systems"],
    details: [
      "Built on Compose Multiplatform, a single UI codebase is reused across Android and Windows, achieving 70% code sharing.",
      "Designed a non-blocking file parsing pipeline using Kotlin Coroutines and Flow, supporting streaming load and memory pooling for GB-scale files.",
      "Introduced Koin dependency injection to fully decouple the file system layer from the view layer, improving unit test coverage.",
      "Monitored layout recompositions via Trace tools, fixing scroll jank caused by high-frequency node re-renders to maintain a stable 60 FPS."
    ],
    challengesSolved: [
      "Large file loading easily caused OOM: Used a virtual memory-mapping approach with a Buffer cache pool and on-demand streaming parsing instead of loading files all at once.",
      "Massive cross-platform file API differences: Abstracted a FileSystem interface in the Common module, using the Expect/Actual mechanism to efficiently implement Android content-provider and JVM File adapters."
    ]
  },
  {
    id: "local-rag-code-reviewer",
    title: "RAG-Based Local Code Security Review Assistant",
    subtitle: "Local white-box audit assistant combining LLM capabilities with vector retrieval",
    summary: "Used RAG retrieval-augmented generation to develop a terminal tool for high-accuracy, privacy-safe security review and patch generation against large local codebases.",
    time: "2025.03 - 2025.06",
    techStack: ["Python", "FastAPI", "LangChain", "PyTorch", "ChromaDB", "React"],
    githubUrl: "https://github.com/dev-architect/rag-code-reviewer",
    images: ["/assets/portfolio/rag-main.svg"],
    heroImage: "/assets/portfolio/rag-main.svg",
    gallery: ["/assets/portfolio/rag-main.svg"],
    relatedPostSlugs: ["rag-ai-engineering"],
    recommendedResumeProfileIds: ["dev", "applications", "security"],
    details: [
      "Used LangChain to orchestrate code parsing and vectorization pipelines, with AST-based intelligent code splitting to preserve function structure integrity.",
      "Implemented local semantic code search with ChromaDB vector database, automatically extracting the top 5 most relevant code chunks as prompt context.",
      "Built an async concurrent response back-end with FastAPI, managing concurrent model inference tasks via AsyncIO coroutine pools, keeping response latency under 2 seconds.",
      "Built a React + MUI audit visualization panel supporting side-by-side diff preview of original code versus AI-generated security patches."
    ],
    challengesSolved: [
      "LLM hallucinations generating useless fixes: Embedded strict boundary constraints and few-shot rules in the System Prompt to prevent code generation outside retrieved context, reducing false positive rates by 35%.",
      "Slow local scan speed: Built a local index cache and async incremental scanning strategy, improving incremental index rebuild speed by 4x after project changes."
    ]
  },
  {
    id: "intranet-lateral-movement-platform",
    title: "Intranet Lateral Movement & Automated Audit Platform",
    subtitle: "Clustered scan control and asset risk orchestration system",
    summary: "Designed and developed a visual security audit platform integrating intranet asset mapping, batch vulnerability detection, and MSF RPC automated exploitation.",
    time: "2024.09 - 2025.01",
    techStack: ["Go", "Metasploit RPC", "Nuclei API", "React", "WebSockets"],
    images: ["/assets/portfolio/sec-main.svg"],
    heroImage: "/assets/portfolio/sec-main.svg",
    gallery: ["/assets/portfolio/sec-main.svg"],
    relatedPostSlugs: ["pentest-lateral-movement"],
    recommendedResumeProfileIds: ["security", "pentest", "systems"],
    details: [
      "Wrote a high-performance port scanner and asset protocol mapper in Go using goroutine pools for concurrent scanning, achieving 3x the speed of Python equivalents.",
      "Integrated Metasploit RPC and Nuclei API to automatically orchestrate vulnerability detection PoC tasks based on asset discovery and vulnerability tags.",
      "Established WebSocket bidirectional connections in the React UI for real-time control of background scan tasks (start, pause) with live log output.",
      "The platform can automatically map the topology relationships of network assets from scan results, clearly reconstructing potential lateral movement attack paths."
    ],
    challengesSolved: [
      "Lateral scanning causing network congestion and IDS alerts: Developed an adaptive packet-rate control algorithm that automatically adjusts scan frequency based on network latency and packet loss, with traffic fingerprint obfuscation."
    ]
  }
];
