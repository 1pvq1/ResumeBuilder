
# plan:

双形态简历系统：可交互的动态网页简历 + 可打印的专业 PDF 简历

# draft

```
resume-proj/
│
├── index.html
│
├── css/
│   ├── base.css          ← 全局基础样式（排版、布局、reset）
│   ├── theme-cyber.css   ← 赛博朋克主题
│   ├── theme-fluent.css  ← Fluent UI 主题
│   ├── components.css    ← 卡片、pill、导航栏等组件样式
│   └── layout.css        ← 布局相关（grid、两栏、响应式）
│
├── js/
│   ├── main.js           ← 页面逻辑（导航、滚动、主题切换）
│   ├── theme.js          ← 主题管理（注册主题、切换主题）
│   ├── data.js           ← 简历数据（JSON 格式）
│   └── render.js         ← 根据 data.js 渲染页面
│
├── assets/
│   ├── icons/
│   └── certs/
│
└── templates/
    ├── section-about.html
    ├── section-skills.html
    ├── section-projects.html
    ├── section-experience.html
    ├── section-education.html
    └── section-certificates.html
```


