// src/data/resume.ts

export const resumeData = {
  about: {
    name: "姓名：xxx",
    title: " 技能专长：信息安全｜渗透测试｜逆向分析｜跨平台开发",
    description: `信息安全专业本科生，具备扎实的安全理论基础、丰富的实战经验与跨平台开发能力。
    热爱技术钻研，具备丰富的线上实战经验与项目开发经历。
    专注于安全工具链开发、自动化分析、逆向工程与漏洞研究。熟悉 Windows / Linux 安全机制、协议逆向、LLM 安全辅助分析，能够独立完成从架构设计到实现落地的工程化工作。
    求职方向为 安全研发 / 软件安全工程师，对安全工具开发、逆向分析与自动化安全平台建设有长期兴趣，
    接受混合办公模式。`,
    email: "常用邮箱：example@xxx.com",
    github: "Git 库： https://github.com/xxxxxx",
    phone: "电话：+xx 1234567890",
    avatar: "/assets/icons/avatar.png"
  },

  skills: [
    {
      group: "渗透测试（Penetration Testing）",
      items: [
        {
          title: "信息收集",
          list: ["Nmap", "Masscan", "Gobuster"],
          description: [
            "熟练使用 Nmap 进行端口扫描、服务识别、版本探测",
            "掌握 Masscan 的高速扫描特性，适用于大规模资产探测",
            "能根据扫描结果推断潜在攻击面与服务弱点"
          ]
        },
        {
          title: "漏洞扫描",
          list: ["AWVS", "Nessus", "OpenVAS", "Hydra", "Nuclei"],
          description: [
            "使用 AWVS 进行 Web 漏洞扫描，结合手工验证提升准确性",
            "使用 Nessus / OpenVAS 进行服务漏洞扫描，识别中高危风险点",
            "使用 Hydra / Medusa 进行弱口令爆破，掌握常见协议的爆破策略",
            "使用 Nuclei 进行批量化漏洞扫描，能根据场景自定义模板"]
        },
        {
          title: "漏洞利用",
          list: ["BurpSuite", "SQLMap", "Metasploit", "ysoserial", "marshalsec"],
          description: [
            "熟练使用 BurpSuite 进行抓包、重放、爆破、流量修改、插件扩展等操作",
            "使用 SQLMap 进行 SQL 注入自动化利用，掌握手工注入技巧",
            "使用 Metasploit 进行漏洞利用、Payload 生成、会话管理",
            "掌握常见反序列化漏洞利用链（Java / PHP / .NET）",
            "熟悉 SSRF、XXE、SSTI、文件上传等漏洞的手工利用方法"]
        },
        {
          title: "权限提升",
          list: ["winPEAS", "linPEAS", "pspy", "JuicyPotato", "Mimikatz"],
          description: ["熟练使用 winPEAS / Seatbelt 进行 Windows 信息收集与提权路径分析",
            "使用 linPEAS / pspy 进行 Linux 提权信息收集与进程监控",
            "掌握常见提权方式：SUID、sudo 配置错误、内核漏洞、计划任务等",
            "使用 Mimikatz 进行凭证提取、票据操作、LSA 秘钥读取",
            "熟悉 JuicyPotato / PrintSpoofer 等 Windows 特权提升方法"]
        },
        {
          title: "权限维持",
          list: ["SSH Key", "Scheduled Tasks", "Empire", "Cobalt Strike（基础）"],
          description: [
            "掌握 SSH Key、计划任务、服务劫持等常见持久化方式",
            "熟悉 Windows 注册表、WMI、服务等持久化技术", "使用 Empire 进行 C2 控制、模块化攻击链构建", "具备 Cobalt Strike 基础使用能力（Beacon、Listener、会话管理）"]
        },
        {
          title: "横向移动",
          list: ["CrackMapExec", "Impacket", "Evil-WinRM", "BloodHound"],
          description: [
            "使用 CrackMapExec 进行 SMB、WinRM、RDP 等协议的横向移动", "使用 Impacket 工具集进行票据攻击、远程命令执行、AD 攻击", "使用 Evil-WinRM 进行 Windows 远程管理与横向移动", "使用 BloodHound 分析域关系图谱，识别可利用路径", "掌握 Pass-the-Hash、Pass-the-Ticket、Kerberoasting 等攻击方式"]
        },
        {
          title: "痕迹清理",
          list: ["wevtutil", "Clear-EventLog", "rootkit 基础"],
          description: [
            "掌握 Windows / Linux 日志清理方法，熟悉常见日志位置", "能够隐藏文件、进程、服务等痕迹，降低被发现概率", "了解 rootkit 基础原理，掌握简单的痕迹隐藏技巧"]
        },
        {
          title: "报告撰写",
          list: ["Markdown", "Typora", "CVSS", "OWASP ASVS"],
          description: ["能够根据漏洞链路撰写完整复现步骤与修复建议", "熟悉 CVSS 风险评级方法，能够准确评估漏洞危害", "熟悉 OWASP ASVS / Top 10 等安全标准", "具备清晰、结构化的安全报告撰写能力"]
        }]
    },
    {
      group: "逆向分析",
      items: [
        {
          title: "工具",
          list: ["IDA Pro", "Ghidra", "x64dbg/ollydbg", "winDbg", "Frida", "rizin/cutter，apktool"],
          description: [
            "了解 cutter 的分析方式，适用于轻量级逆向场景, 能够使用 strace / ltrace、objdump、readelf 分析 Linux ELF 程序行为",
            "熟练使用 IDA Pro 进行静态分析、函数重建、伪代码阅读与交叉引用分析",
            "掌握 Ghidra 的反编译、符号恢复、脚本自动化能力，适用于大型项目分析",
            "熟悉 x64dbg 的动态调试、断点设置、寄存器跟踪与内存修改, 掌握 WinDbg 的基本使用，可进行 Windows 用户态与内核态调试",
            "正在学习 Android 逆向，掌握 JADX / apktool 的基础使用，了解 smali 代码结构, 使用 Frida 进行动态注入、Hook、API 拦截与行为监控"
          ]
        },
        {
          title: "能力",
          list: ["静态分析", "动态调试", "协议逆向", "恶意样本分析", "补丁制作","Linux ELF 加载机制理解"],
          description: [
            "能够通过静态分析快速定位关键逻辑、加密算法、校验流程与漏洞点",
            "掌握动态调试技巧，可在运行时跟踪程序行为、分析控制流与数据流",
            "具备协议逆向能力，能够通过抓包、行为分析还原私有协议格式",
            "具备恶意样本分析经验，能够识别常见混淆、加壳、反调试与反虚拟机技术",
            "能够制作补丁（Patch），实现功能修改、校验绕过或逻辑修复",
            "理解 Linux ELF 文件结构、动态链接、符号表与加载流程  "
          ]
        },
        {
          title: "专项方向",
          list: ["加壳/脱壳", "反调试绕过", "Hook 技术", "内存取证","Fuzzing 辅助逆向"],
          description: [
            "掌握常见加壳方式（UPX、VMProtect、Themida）及对应脱壳思路",
            "熟悉反调试检测点（IsDebuggerPresent、异常处理、时序检测）与绕过方法",
            "能够使用 Hook 技术（Inline Hook、IAT Hook）实现行为监控与逻辑修改",
            "具备内存取证基础，能够分析进程内存结构、提取敏感数据或关键逻辑"
          ]
        }
      ]
    },

    {
      group: "开发能力",
      items: [
        {
          title: "编程语言",
          list: ["C#", "Kotlin", "Python", "TypeScript",],
          description: [
            "熟练使用 C# 进行桌面应用、跨平台应用（.NET MAUI）与后端开发",
            "掌握 Kotlin 在 Compose Multiplatform 中的 UI 构建与跨平台逻辑复用",
            "熟悉 Python 的脚本开发、自动化工具编写、漏洞利用脚本构建",
            "熟练使用 TypeScript + React 进行前端开发，具备组件化与状态管理经验",

          ]
        },
        {
          title: "跨平台开发",
          list: [".NET MAUI", "Compose Multiplatform", "React", "Electron（基础）"],
          description: [
            "具备跨平台架构设计能力，能够抽象业务逻辑并在多端复用",
            "熟悉 MAUI 的控件体系、依赖注入、平台差异化处理",
            "掌握 Compose Multiplatform 的声明式 UI、状态管理与多端适配",
            "能够使用 React 构建高可维护性的前端界面，具备良好的组件化思维"
          ]
        },
        {
          title: "工程能力",
          list: ["模块化设计", "依赖注入", "组件化 UI", "跨平台抽象", "MVVM"],
          description: [
            "具备模块化架构设计能力，能够将业务拆分为可复用、可维护的独立模块",
            "熟悉依赖注入（DI）与 IOC 容器的使用，提高代码可测试性与扩展性",
            "掌握 MVVM 模式，能够构建清晰的 UI 与业务逻辑分层",
            "具备跨平台抽象能力，能够封装平台差异并提供统一接口",
            "能够设计组件化 UI，提高界面一致性与可维护性"
          ]
        },
        {
          title: "安全开发",
          list: ["SDL", "威胁建模", "安全编码", "输入验证", "日志审计"],
          description: [
            "了解 SDL（安全开发生命周期），能够在开发阶段提前识别安全风险",
            "具备威胁建模能力（STRIDE），能够分析潜在攻击面与风险点",
            "熟悉常见安全编码规范，避免 SQL 注入、XSS、CSRF 等常见漏洞",
            "掌握输入验证、权限控制、敏感数据保护等安全设计原则",
            "具备日志审计与异常监控能力，能够构建安全可追溯系统"
          ]
        },
        {
          title: "自动化与脚本",
          list: ["Python", "PowerShell", "Bash", "Requests", "Selenium"],
          description: [
            "能够使用 Python 编写自动化脚本、扫描器、数据处理工具",
            "熟悉 PowerShell 的系统管理、信息收集与自动化能力",
            "掌握 Bash 脚本编写，适用于 Linux 环境的批处理与自动化任务",
            "能够使用 Requests / aiohttp 构建网络请求脚本与 API 调用工具",
            "具备使用 Selenium 进行自动化测试与爬虫开发的经验"
          ]
        }
      ]
    }

  ],

  projects: [
    {
      title: "集成 LLM 的辅助渗透测试工具",
      time: "2024 - 长期维护",
      tech: "[开源] + C# + .NET9 + Python + FastAPI + LangChain + Xray API",
      summary: "开发一款结合大语言模型的渗透测试辅助工具，目标是提升漏洞分析效率与报告生成质量。",
      contribution: [
        "设计整体架构，使用 FastAPI 构建后端服务，集成 LangChain 实现 LLM 推理链路",
        "实现自动化信息收集模块，结合 Subfinder / Nmap / Xray 进行资产探测与漏洞扫描",
        "构建 Prompt 模板，使 LLM 能自动分析扫描结果、生成漏洞复现步骤与修复建议",
        "实现报告自动化生成模块，支持 Markdown / PDF 导出",
        "最终使漏洞分析效率提升约 40%，显著减少人工整理时间"
      ]
    }

    ,
    {
      title: "跨平台文件分析工具",
      time: "2025.06 – 2025.08",
      tech: "Kotlin Compose Multiplatform",
      summary: "开发一款跨平台文件分析工具，统一 UI 组件与业务逻辑，实现 Windows / macOS / Linux 三端一致体验。",
      contribution: [
        "负责整体架构设计，采用 MVVM + 多模块拆分",
        "实现文件解析核心模块，支持多种文件格式",
        "构建跨平台 UI 组件库，统一主题与交互逻辑",
        "优化性能，提升大文件解析速度 40%"
      ]
    },
    {
      title: "安卓应用分析扫描器",
      time: "2024.11 – 2025.02",
      tech: "Python + JADX + Frida + ADB",
      summary: "开发一款针对 Android APK 的静态与动态分析工具，用于快速识别安全风险与敏感行为。",
      contribution: [
        "集成 JADX 进行 APK 反编译，自动提取敏感 API、权限、网络请求等信息",
        "使用 Frida 实现动态 Hook，监控应用运行时行为与敏感数据流向",
        "实现自动化扫描规则，包括 WebView 漏洞、明文存储、弱加密等检测项",
        "构建 ADB 交互模块，实现自动安装、启动、日志抓取等操作",
        "最终实现对 APK 的一键分析，提高安全检测效率 50%+"
      ]
    }
    ,
    {
      title: "安卓设备辅助工具",
      time: "2024.06 – 2024.09",
      tech: "Kotlin + ADB + Compose Multiplatform",
      summary: "开发一款跨平台的 Android 设备辅助工具，用于设备管理、调试与数据采集。",
      contribution: [
        "使用 Compose Multiplatform 构建跨平台 UI，实现 Windows / macOS 一致体验",
        "封装 ADB 指令，支持设备信息获取、应用管理、日志抓取、屏幕录制等功能",
        "实现多设备并行管理，提高调试效率",
        "构建插件式架构，支持后续扩展更多设备操作模块",
        "工具在团队内部使用后显著提升测试与调试效率"
      ]
    }
    ,
    {
      title: "UI 空间设计系统",
      time: "2024.03 – 2024.06",
      tech: "React + TypeScript + CSS Modules",
      summary: "设计并实现一套可复用的 UI 空间布局系统，用于构建高一致性、高可维护性的前端界面。",
      contribution: [
        "设计空间系统（Spacing System），定义统一的间距、层级、布局规范",
        "构建组件化 UI 库，包括导航栏、卡片、标签、布局容器等基础组件",
        "实现主题切换系统（深色/浅色），支持全局变量与渐变动画",
        "优化组件结构，提高可维护性与复用性，减少重复代码 30%+",
        "系统成功应用于多个内部项目，显著提升 UI 一致性"
      ]
    }
    ,
    {
      title: "内网渗透辅助平台",
      time: "2024.01 – 2024.03",
      tech: "C# + .NET 8 + WPF + Impacket",
      summary: "开发一款用于内网渗透测试的辅助平台，整合信息收集、凭证提取与横向移动能力。",
      contribution: [
        "实现主机信息收集模块，包括端口、服务、补丁、进程等信息",
        "集成 Mimikatz 模块，实现凭证提取与票据操作",
        "封装 Impacket 工具链，实现 SMB 扫描、远程命令执行与横向移动",
        "构建可视化界面，支持节点拓扑展示与攻击链可视化",
        "平台用于多次内网渗透测试任务，显著提升效率"
      ]
    }
    ,
    {
      title: "恶意样本行为分析系统",
      time: "2023.10 – 2023.12",
      tech: "Python + Frida + x64dbg + IDA Python",
      summary: "构建一套恶意样本行为分析系统，用于自动化提取样本行为与关键指标。",
      contribution: [
        "使用 Frida 实现动态 Hook，监控 API 调用、文件操作、网络行为",
        "使用 IDA Python 自动化提取函数调用图与字符串信息",
        "构建行为规则库，识别常见恶意行为（持久化、注入、反调试）",
        "实现自动化报告生成，输出 IOC、行为链、关键函数等信息",
        "系统用于多次样本分析任务，显著减少人工分析时间"
      ]
    },
    {
      title: "安全自动化扫描平台",
      time: "2023.07 – 2023.09",
      tech: "Python + Flask + Celery + Xray + Nuclei",
      summary: "开发一套自动化安全扫描平台，整合多种扫描工具，实现任务调度与报告管理。",
      contribution: [
        "集成 Xray / Nuclei，实现 Web 漏洞扫描与批量化检测",
        "使用 Celery 实现任务队列，支持多任务并行扫描",
        "构建任务管理、结果展示、报告导出等功能模块",
        "实现扫描结果自动分类与风险评级",
        "平台用于内部安全巡检，提高扫描效率 60%+"
      ]
    }
  ],

  experience: [
    {
      company: "山西博创经贸有限公司（实习）",
      role: "渗透测试工程师",
      time: "2024.07 – 2024.9",
      summary: "进行部分开发和安全测试项目，负责漏洞挖掘、风险评估与报告撰写。",
      details: [
        "负责对 Web 应用进行渗透测试，使用 BurpSuite、Xray、Nmap 等工具进行信息收集与漏洞扫描，发现并验证多项漏洞",
        "参与安全产品的 UI 组件库建设构建统一界面规；参与内网渗透测试，完成横向移动与权限提升验证",
        "编写安全测试报告，提出修复建议并与开发团队沟通"
      ]
    },
    {
      company: "云影技术团队（校内）",
      role: "安全研究方向成员",
      time: "2023.09 – 2025.06",
      summary: "参与校内安全研究团队，负责漏洞分析、逆向工程与攻防演练。",
      details: [
        "参与多次攻防演练，负责漏洞利用链构造与权限维持",
        "使用 IDA、Ghidra、x64dbg 进行恶意样本分析与逆向调试",
        "研究常见攻击手法并编写技术文档，共同学习交流",
        "开发安全工具脚本，包括批量扫描、日志分析与 PoC 构建，提高团队测试效率，减少重复劳动"
      ]
    }
  ],

  education: [
    {
      school: "某某大学",
      major: "信息安全",
      degree: "本科",
      time: "2021.09 – 2025.06",
      details: [
        "主修课程：网络攻防、密码学、操作系统、计算机网络、软件工程",
        "参与校内攻防演练与安全研究团队",
        "多次获得竞赛奖项（如 CTF、编程竞赛等）"
      ]
    }
  ],

  certificates: [
    {
      name: "2024 黄河流域公安院校网络空间全技能挑战赛",
      org: "山东警察学院",
      time: "2024.05",
      img: "/assets/certs/CTF.jpg",
    },
    {
      name: "Microsoft Learn 技能挑战赛",
      org: "MS",
      time: "2023.08",
      img: "/assets/certs/MS_aiSkill.jpg"
    },
    {
      name: "C# 认证",
      org: "MS 和 FreeCodeCamp ",
      time: "2025.01",
      img: "/assets/certs/MS_cs.png"
    },
    {
      name: "TensorFlow 基础知识",
      org: "MS",
      time: "2023.04",
      img: "/assets/certs/MS_tf.png"
    },
    {
      name: "使用 .NET MAUI 生成移动应用和桌面应用",
      org: "MS",
      time: "2025.01",
      img: "/assets/certs/MS_maui.png"
    },
  ],

  footer: { description: "© 2025 xxx · v2" }
};