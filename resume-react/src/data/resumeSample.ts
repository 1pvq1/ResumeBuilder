// src/data/resume.ts

export const resumeData = {
  about: {
    name: "姓名：xxx",
    title: " 技能专长：信息｜测试｜分析｜跨平台开发",
    description: `信息安全专业本科生，具备扎实的安全理论基础、丰富的实战经验与跨平台开发能力。
    热爱技术钻研
    接受混合办公模式。`,
    email: "常用邮箱：example@xxx.com",
    github: "Git 库： https://github.com/xxxxxx",
    phone: "电话：+xx 1234567890",
    avatar: "/assets/icons/avatar.png"
  },

  skills: [
    {
      group: "测试",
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
          group: "分析",
          items: [
            {
              title: "工具",
              list: ["winDbg"],
              description: [
                "了解 cutter 的分析方式，适用于轻量级逆向场景, 能够使用 strace / ltrace、objdump、readelf 分析 Linux ELF 程序行为",
                "正在学习 Android 逆向，掌握 JADX / apktool 的基础使用，了解 smali 代码结构, 使用 Frida 进行动态注入、Hook、API 拦截与行为监控"
              ]
            },
          ]
        },
        {
          group: "开发能力",
          items: [
            {
              title: "编程语言",
              list: ["C"],
              description: [
                "熟练使用 C 进行系统级编程，具备扎实的内存管理、指针操作与数据结构基础",
              ]
            },
            {
              title: "开发",
              list: ["Compose Multiplatform"],
              description: [
                "具备跨平台架构设计能力，能够抽象业务逻辑并在多端复用",
              ]
            },
            {
              title: "工程能力",
              list: ["模块化设计", "依赖注入", "组件化 UI", "跨平台抽象", "MVVM"],
              description: [
                "具备模块化架构设计能力，能够将业务拆分为可复用、可维护的独立模块",
              ]
            },
          ],
        },
      ],
    }],
  certificates: [] as { name: string; org?: string; time?: string; img?: string; id?: string }[],
  projects: [
    {
      title: "测试工具",
      time: "2024 - 长期维护",
      tech: "[开源] ",
      summary: "开发一款。",
      contribution: [
        "设计整体架构，显著减少人工整理时间"
      ]
    }

    ,
    {
      title: "平台",
      time: "2025",
      tech: "C",
      summary: "开发一款。",
      contribution: [
        "负责整体架构设计，采用 MVVM + 多模块拆分",
        "实现文件解析核心模块，支持多种文件格式",
        "构建跨平台 UI 组件库，统一主题与交互逻辑",
        "优化性能，提升大文件解析速度 40%"
      ]
    },
    {
      title: "安卓应用",
      time: "2025",
      tech: "Python",
      summary: "开发一款针对",
      contribution: [
        "集成 JADX 进行 APK 反编译，自动提取敏感 API、权限、网络请求等信息",
        "使用 Frida 实现动态 Hook，监控应用运行时行为与敏感数据流向",
        "实现自动化扫描规则，包括 WebView 漏洞、明文存储、弱加密等检测项",
        "构建 ADB 交互模块，实现自动安装、启动、日志抓取等操作",
        "最终实现对 APK 的一键分析，提高安全检测效率 50%+"
      ]
    },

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
      major: "xxxx",
      degree: "本科",
      time: "xxxx",
      details: [
        "主修课程：xxx",
        "参与校内xxx团队",
        "多次获得竞赛奖项（xxx）"
      ]
    }
  ],

  footer: { description: "© 2025 xxx · v2" }
};