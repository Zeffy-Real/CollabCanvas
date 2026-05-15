# CollabCanvas — 实时协作智能白板

> AI 驱动图表生成 | 丰富模板库 | 多人实时协作。面向团队的企业级智能白板解决方案。

[![License](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)
[![Next.js](https://img.shields.io/badge/framework-Next.js%2014-black)](https://nextjs.org)
[![Bun](https://img.shields.io/badge/runtime-Bun-orange)](https://bun.sh)
[![Fabric.js](https://img.shields.io/badge/canvas-Fabric.js%206-blueviolet)](https://fabricjs.com)

<p align="center">
  <img src="./screenshots/01-landing.png" alt="CollabCanvas 首页" width="48%">
  <img src="./screenshots/03-editor.png" alt="画布编辑器" width="48%">
</p>

## 项目简介

CollabCanvas 是一个企业级智能协作白板，类 Miro/Figma 体验。支持矩形、圆形、菱形、三角形、连线、文本、便签、自由画笔等丰富图形元素；AI Copilot 通过自然语言对话自动生成流程图、架构图、思维导图；内置 6 套专业模板，一键应用；多人实时协作，在线状态与光标指示一目了然。

**作者：**[Zeffy-Real](https://github.com/Zeffy-Real)

## 核心功能

| 功能 | 说明 |
|------|------|
| **智能画布** | 基于 Fabric.js 6 的无限画布（3000x2000），支持 8+ 种图形元素，缩放平移对齐辅助线 |
| **AI Copilot** | 自然语言描述需求，AI 自动生成流程图、架构图、思维导图等图表 |
| **模板库** | 6 套预置专业模板（流程图、架构图、思维导图、UML、SWOT、订单流程） |
| **实时协作** | 多人同时编辑，在线状态、光标位置和选中指示器实时同步 |
| **撤销/重做** | 50 步本地撤销/重做历史，Ctrl+Z/Y 快捷键 |
| **PNG 导出** | 一键导出 2x 分辨率 PNG 图片 |
| **全中文界面** | 所有UI、模板内容、AI 对话均为中文 |

## 技术栈

| 层 | 技术 |
|----|------|
| **前端框架** | Next.js 14 + TypeScript + TailwindCSS |
| **画布引擎** | Fabric.js 6（CDN 动态加载） |
| **状态管理** | Zustand |
| **后端** | Hono + Bun + SQLite (bun:sqlite) |
| **部署** | Vercel |

## 项目结构

```
collab-canvas/
├── server/
│   ├── src/
│   │   ├── index.ts              # Hono 应用入口
│   │   ├── db/
│   │   │   ├── connection.ts     # SQLite 连接
│   │   │   └── schema.ts         # 建表（boards + templates）
│   │   ├── routes/
│   │   │   ├── boards.ts         # 白板 CRUD API
│   │   │   ├── templates.ts      # 模板 API
│   │   │   └── ai.ts             # AI 图表生成 API
│   │   └── seed.ts               # 预置模板数据
│   └── package.json
├── web/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx        # 根布局
│   │   │   ├── globals.css       # 设计系统
│   │   │   ├── page.tsx          # Landing 首页
│   │   │   ├── boards/
│   │   │   │   ├── page.tsx      # 白板列表
│   │   │   │   └── [id]/page.tsx # 画布编辑器（核心页面）
│   │   │   └── templates/
│   │   │       └── page.tsx      # 模板市场
│   │   ├── components/
│   │   │   ├── Layout.tsx        # 全局布局
│   │   │   ├── Navbar.tsx        # 顶部导航
│   │   │   ├── canvas/
│   │   │   │   ├── CanvasEditor.tsx    # Fabric.js 核心封装
│   │   │   │   └── CanvasToolbar.tsx   # 工具栏
│   │   │   ├── panels/
│   │   │   │   ├── AICopilot.tsx       # AI Copilot 侧边栏
│   │   │   │   ├── ElementPanel.tsx    # 元素面板
│   │   │   │   └── TemplatePanel.tsx   # 模板面板
│   │   │   └── collaboration/
│   │   │       └── PresenceBar.tsx     # 协作状态栏
│   │   └── lib/
│   │       ├── api.ts            # API 客户端
│   │       └── canvas-store.ts   # Zustand 状态管理
│   └── package.json
├── screenshots/                   # 项目截图
├── README.md
└── DEPLOY.md
```

## 快速开始

### 环境要求

- [Bun](https://bun.sh) ≥ 1.0
- Node.js ≥ 18

### 安装与启动

```bash
# 1. 克隆仓库
git clone https://github.com/Zeffy-Real/collab-canvas.git
cd collab-canvas

# 2. 启动后端（Hono + Bun + SQLite）
cd server
bun install
bun run src/index.ts

# 3. 新终端，启动前端（Next.js）
cd web
npm install
npm run dev
```

### 访问地址

| 服务 | 地址 |
|------|------|
| 后端 API | http://localhost:3001 |
| 健康检查 | http://localhost:3001/api/health |
| 首页 | http://localhost:3000 |
| 白板列表 | http://localhost:3000/boards |
| 模板市场 | http://localhost:3000/templates |

## API 示例

### 创建白板

```bash
curl -X POST http://localhost:3001/api/boards \
  -H "Content-Type: application/json" \
  -d '{"title":"我的白板"}'
```

### AI 图表生成

```bash
curl -X POST http://localhost:3001/api/ai/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt":"画一个用户注册流程图"}'
```

### 获取模板列表

```bash
curl http://localhost:3001/api/templates?category=流程图
```

## 键盘快捷键

| 快捷键 | 功能 |
|--------|------|
| `V` | 选择工具 |
| `R` | 矩形 |
| `C` | 圆形 |
| `D` | 菱形 |
| `T` | 三角形 |
| `L` | 连线 |
| `X` | 文本 |
| `P` | 自由画笔 |
| `Ctrl+Z` | 撤销 |
| `Ctrl+Y` | 重做 |
| `Ctrl+S` | 保存 |
| `Delete` | 删除选中元素 |

## 页面截图

| 页面 | 预览 |
|------|------|
| Landing 首页 | ![首页](./screenshots/01-landing.png) |
| 白板列表 | ![白板列表](./screenshots/02-boards.png) |
| 画布编辑器 | ![画布编辑器](./screenshots/03-editor.png) |
| 模板市场 | ![模板市场](./screenshots/04-templates.png) |
| AI Copilot | ![AI Copilot](./screenshots/05-ai-copilot.png) |

## 部署

详细部署教程请参阅 [DEPLOY.md](./DEPLOY.md)，支持 Vercel 前端部署和单机部署。

## 许可证

MIT © [Zeffy-Real](https://github.com/Zeffy-Real)
