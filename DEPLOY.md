# CollabCanvas 部署教程

## 架构概览

CollabCanvas 采用前后端分离架构：
- **后端**：Hono + Bun（端口 3001）
- **前端**：Next.js 14（端口 3000）
- **数据库**：SQLite (bun:sqlite)

## 方案一：Vercel + Railway（推荐）

### 前端部署到 Vercel

1. Fork/Clone 项目到你的 GitHub：
   ```bash
   git clone https://github.com/Zeffy-Real/collab-canvas.git
   cd collab-canvas/web
   ```

2. 在 [Vercel](https://vercel.com) 导入项目，选择 `collab-canvas/web` 目录。

3. 设置环境变量：
   ```
   NEXT_PUBLIC_API_URL = https://your-backend.railway.app
   ```

4. 修改 `web/src/lib/api.ts` 中的 `API_BASE`：
   ```ts
   const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
   ```

5. 部署。Vercel 会自动检测 Next.js 并构建。

### 后端部署到 Railway

1. 在 [Railway](https://railway.app) 创建新项目，选择 "Deploy from GitHub repo"。

2. 设置 Root Directory 为 `server/`。

3. 设置启动命令：
   ```bash
   bun run src/index.ts
   ```

4. Railway 会自动安装 `package.json` 中的依赖（hono， nanoid）。

5. 部署完成。Railway 会提供公开 URL。

6. 将 Railway URL 更新到 Vercel 的 `NEXT_PUBLIC_API_URL` 环境变量。

## 方案二：单机部署

### 后端

```bash
cd server
bun install
bun run src/index.ts
```

后端会在 3001 端口启动，SQLite 数据库文件自动创建在 `server/data/` 目录。

### 前端

```bash
cd web
npm install
npm run build
npm start
```

生产模式下 Next.js 默认在 3000 端口运行。

## 方案三：Docker 部署

### docker-compose.yml

```yaml
version: "3.8"
services:
  backend:
    image: oven/bun:1
    working_dir: /app
    volumes:
      - ./server:/app
      - server_data:/app/data
    ports:
      - "3001:3001"
    command: bun run src/index.ts
  frontend:
    image: node:20-alpine
    working_dir: /app
    volumes:
      - ./web:/app
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://backend:3001
    command: sh -c "npm install && npm run build && npm start"
    depends_on:
      - backend

volumes:
  server_data:
```

## 环境变量

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:3001` | 前端连接后端的地址 |

## 验证部署

1. 访问 `http://localhost:3001/api/health`，应返回 `{"status":"healthy","service":"CollabCanvas"}`
2. 访问前端首页，应显示 Landing 页面
3. 点击「开始创作」进入白板列表
4. 创建一个白板，测试画布编辑功能
5. 打开 AI Copilot 测试图表生成
