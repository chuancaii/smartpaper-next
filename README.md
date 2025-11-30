# 智能论文参考文献助手

一个基于 Next.js 和 Google Gemini AI 的智能论文参考文献分析工具。上传 PDF 论文，自动提取参考文献列表，一键搜索摘要及全文下载链接。

## ✨ 功能特性

- 📄 **PDF 分析**：自动解析 PDF 中的参考文献章节
- 🤖 **AI 提取**：使用 Gemini AI 智能识别参考文献格式
- 🔍 **在线搜索**：一键搜索参考文献的摘要和下载链接
- 💡 **智能优化**：自动优化搜索关键词提高准确率
- 🎨 **现代 UI**：基于 Tailwind CSS 的美观界面

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

在项目根目录创建 `.env.local` 文件：

```env
GEMINI_API_KEY=your_api_key_here
```

获取 API Key：访问 [Google AI Studio](https://aistudio.google.com/app/apikey)

### 3. 启动开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看应用。

## 📦 技术栈

- **框架**：Next.js 16 (App Router)
- **AI**：Google Gemini 2.5 Flash
- **样式**：Tailwind CSS 4
- **语言**：TypeScript
- **UI 库**：React 19

## 🌐 部署到 Vercel

### 方法 1：通过 GitHub（推荐）

1. 将代码推送到 GitHub：

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/smartpaper-next.git
git push -u origin main
```

2. 在 [Vercel](https://vercel.com) 导入项目：
   - 点击 "Add New Project"
   - 选择你的 GitHub 仓库
   - 添加环境变量 `GEMINI_API_KEY`
   - 点击 "Deploy"

### 方法 2：通过 Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

### ⚙️ 环境变量配置

在 Vercel Dashboard > Settings > Environment Variables 中添加：

- `GEMINI_API_KEY`: 你的 Google Gemini API 密钥

详细部署指南请查看 [DEPLOY.md](./DEPLOY.md)

## 📝 项目结构

```
smartpaper-next/
├── app/
│   ├── api/                    # API 路由
│   │   ├── extract-references/ # 提取参考文献
│   │   └── search-reference/   # 搜索参考文献
│   ├── page.tsx               # 主页面
│   └── layout.tsx             # 布局
├── components/                # React 组件
│   ├── Button.tsx
│   └── SearchResultCard.tsx
├── services/                  # 服务层
│   └── geminiService.ts
├── types.ts                   # TypeScript 类型定义
└── .env.local                # 环境变量（不提交到 Git）
```

## 🔒 安全性

- ✅ API Key 仅在服务端使用，不会暴露给客户端
- ✅ 所有 AI 调用都通过后端 API 路由
- ✅ `.env.local` 已在 `.gitignore` 中

## 📄 许可证

MIT License

## 🙏 致谢

- [Next.js](https://nextjs.org/)
- [Google Gemini](https://deepmind.google/technologies/gemini/)
- [Vercel](https://vercel.com/)
