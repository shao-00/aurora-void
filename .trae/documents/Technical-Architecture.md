# 技术架构文档

## 1. 技术选型

| 技术 | 用途 |
|-----|------|
| React 18 | UI 框架 |
| Vite | 构建工具 |
| Tailwind CSS | 样式框架 |
| Lucide React | 图标库 |
| Canvas API | 星尘粒子系统 |

## 2. 项目结构

```
/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── AuroraBackground.jsx    # 极光背景
        ├── StardustParticles.jsx   # 星尘粒子
        ├── SearchBar.jsx           # 搜索栏
        ├── BookmarkGrid.jsx        # 书签网格
        └── Clock.jsx               # 时钟
```

## 3. 组件说明

| 组件 | 职责 |
|-----|------|
| AuroraBackground | 多层 CSS 渐变动画，实现极光流动效果 |
| StardustParticles | Canvas 绘制粒子系统 |
| SearchBar | 玻璃态搜索框，支持 Google 搜索跳转 |
| BookmarkGrid | 四象限书签卡片布局 |
| Clock | 实时时间显示 |

## 4. 路由定义

单页应用，无需路由。所有功能在 index.html 加载后直接呈现。
