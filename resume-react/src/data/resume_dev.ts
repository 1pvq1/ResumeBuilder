// src/data/resume_dev.ts

export const resumeDev = {
  skills: [
    {
      group: "编程语言",
      items: [
        {
          title: "C# / .NET",
          list: ["C#", ".NET 8/9", "LINQ", "Async/Await", "MAUI"],
          description: [
            "熟练使用 C# 进行桌面应用、跨平台应用（.NET MAUI）与后端服务开发",
            "掌握异步编程模型（async/await），能够构建高并发、高性能的服务端逻辑",
            "熟悉依赖注入、配置管理、日志体系等 .NET 工程化能力",
            "具备跨平台 UI 构建经验，能够处理平台差异化与多端适配"
          ]
        },
        {
          title: "Kotlin / Compose Multiplatform",
          list: ["Kotlin", "Compose Multiplatform", "Coroutines", "Ktor"],
          description: [
            "掌握 Compose Multiplatform 的声明式 UI、状态管理与跨平台组件构建",
            "具备多端统一 UI 体系设计能力，能够抽象业务逻辑并在多端复用",
            "熟悉 Kotlin 协程模型，能够构建高可读性、高扩展性的异步逻辑",
            "具备使用 Ktor 构建轻量级服务端或本地工具的经验"
          ]
        },
        {
          title: "TypeScript / React",
          list: ["TypeScript", "React", "Hooks", "Context", "MUI"],
          description: [
            "熟练使用 TypeScript + React 构建前端应用，具备组件化、模块化开发能力",
            "掌握 Hooks、Context、状态管理等核心机制，能够构建高可维护性 UI",
            "具备使用 MUI 构建主题化、可复用组件体系的经验",
            "熟悉前端工程化（Vite/Webpack）、路由、接口封装与性能优化"
          ]
        },
        {
          title: "Python",
          list: ["Python", "FastAPI", "Requests", "AsyncIO"],
          description: [
            "熟悉 Python 的脚本开发、自动化工具编写与数据处理能力",
            "能够使用 FastAPI 构建轻量级后端服务，具备 API 设计与文档化能力",
            "掌握 Requests / aiohttp 进行网络请求、爬虫与自动化任务开发",
            "具备构建 CLI 工具、扫描器、数据处理脚本的经验"
          ]
        }
      ]
    },

    {
      group: "跨平台开发",
      items: [
        {
          title: "UI 构建与多端适配",
          list: [".NET MAUI", "Compose Multiplatform", "React"],
          description: [
            "具备跨平台架构设计能力，能够抽象业务逻辑并在多端复用",
            "熟悉 MAUI 的控件体系、依赖注入、平台差异化处理与资源管理",
            "掌握 Compose Multiplatform 的声明式 UI、状态管理与多端适配策略",
            "能够构建统一的 UI 组件库，提高界面一致性与可维护性"
          ]
        },
        {
          title: "架构与工程化",
          list: ["模块化设计", "MVVM", "DI", "组件化 UI", "多模块拆分"],
          description: [
            "具备模块化架构设计能力，能够将业务拆分为可复用、可维护的独立模块",
            "熟悉依赖注入（DI）与 IOC 容器，提高代码可测试性与扩展性",
            "掌握 MVVM 模式，能够构建清晰的 UI 与业务逻辑分层",
            "具备跨平台抽象能力，能够封装平台差异并提供统一接口",
            "能够设计组件化 UI，提高界面一致性、可维护性与可扩展性"
          ]
        }
      ]
    },

    {
      group: "工程能力",
      items: [
        {
          title: "软件工程",
          list: ["Clean Architecture", "模块化", "可测试性", "可维护性"],
          description: [
            "具备良好的架构意识，能够根据业务规模选择合适的架构模式",
            "熟悉 Clean Architecture / 分层架构，能够构建高内聚、低耦合的系统",
            "具备单元测试、接口隔离、Mock 等工程化能力",
            "能够通过抽象与封装提升代码可维护性与可扩展性"
          ]
        },
        {
          title: "性能优化",
          list: ["Profiling", "内存优化", "异步优化", "I/O 优化"],
          description: [
            "能够使用 Profiling 工具分析性能瓶颈（CPU/Memory/I/O）",
            "掌握异步模型优化策略，提高应用响应速度与吞吐量",
            "具备大文件处理、流式处理、缓存策略等性能优化经验",
            "能够根据平台特性进行 UI 性能调优（Compose / MAUI / React）"
          ]
        },
        {
          title: "工具链与自动化",
          list: ["Git", "CI/CD", "Selenium", "脚本自动化"],
          description: [
            "熟悉 Git 分支策略、代码评审流程与团队协作规范",
            "具备 CI/CD 基础能力，能够构建自动化构建与发布流程",
            "能够使用 Selenium 进行自动化测试与爬虫开发",
            "具备构建自动化脚本、工具链与开发辅助工具的经验"
          ]
        }
      ]
    },

    {
      group: "安全意识（开发者视角）",
      items: [
        {
          title: "安全开发",
          list: ["SDL", "安全编码", "输入验证", "权限控制"],
          description: [
            "了解 SDL（安全开发生命周期），能够在开发阶段识别潜在风险",
            "熟悉常见安全编码规范，避免 SQL 注入、XSS、CSRF 等常见漏洞",
            "掌握输入验证、权限控制、敏感数据保护等安全设计原则",
            "具备日志审计与异常监控能力，能够构建安全可追溯系统"
          ]
        }
      ]
    },

    {
      group: "机器与深度学习工程",
      items: [
        {
          title: "大语言模型（LLM）应用开发",
          list: ["LangChain", "OpenAI API", "Prompt Engineering", "RAG"],
          description: [
            "具备将 LLM 集成到实际项目中的工程能力，能够设计完整的推理链路",
            "熟悉 Prompt Engineering，能够构建结构化 Prompt 模板提升模型稳定性",
            "掌握 LangChain 的链式调用、工具调用、文档处理等核心能力",
            "具备 RAG（检索增强生成）基础能力，能够构建知识库与向量检索流程"
          ]
        },
        {
          title: "机器学习基础",
          list: ["scikit-learn", "Pandas", "NumPy"],
          description: [
            "掌握常见机器学习流程：数据清洗、特征工程、模型训练与评估",
            "能够使用 sklearn 构建分类、聚类、回归等基础模型",
            "熟悉数据处理与分析工具（Pandas / NumPy），能够进行数据预处理与可视化"
          ]
        },
        {
          title: "深度学习基础",
          list: ["PyTorch", "TensorFlow（基础）"],
          description: [
            "了解深度学习基本概念（CNN、RNN、Transformer）与常见应用场景",
            "能够使用 PyTorch 构建简单的神经网络模型并进行训练与推理",
            "具备模型微调（Fine-tuning）基础能力，能够在小规模数据集上进行实验"
          ]
        },
        {
          title: "AI 工程化",
          list: ["FastAPI", "模型部署", "推理优化"],
          description: [
            "能够使用 FastAPI 部署模型推理服务，具备 API 设计与性能优化能力",
            "掌握模型序列化、加载、推理流程，能够构建可复用的推理模块",
            "具备将 AI 能力集成到现有系统中的工程经验（如自动化分析、报告生成）"
          ]
        }
      ]
    }

  ]
};
