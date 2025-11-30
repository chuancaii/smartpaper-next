# 部署指南 - Vercel

## 📦 部署前准备

### 1. 确保所有依赖已安装

```bash
npm install
```

### 2. 本地测试构建

```bash
npm run build
npm start
```

## 🚀 部署到 Vercel

### 方法 1：通过 GitHub（推荐）

1. **上传到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/smartpaper-next.git
   git push -u origin main
   ```

2. **在 Vercel 导入项目**
   - 访问 [vercel.com](https://vercel.com)
   - 点击 "Add New Project"
   - 选择你的 GitHub 仓库
   - 点击 "Import"

3. **配置环境变量**
   在 Vercel 项目设置中添加环境变量：
   - `GEMINI_API_KEY`: 你的 Gemini API Key

4. **部署**
   - Vercel 会自动部署
   - 部署完成后会得到一个 `.vercel.app` 域名

### 方法 2：通过 Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel

# 添加环境变量
vercel env add GEMINI_API_KEY
```

## ⚙️ 环境变量配置

在 Vercel Dashboard > Settings > Environment Variables 中添加：

| 变量名 | 值 | 说明 |
|--------|-----|------|
| `GEMINI_API_KEY` | `AIzaSy...` | Google Gemini API 密钥 |

**注意**：
- ✅ Vercel 服务器在国外，不需要配置代理
- ✅ 不要将 `.env.local` 文件提交到 Git
- ✅ 确保 `.gitignore` 包含 `.env*`

## 🔒 安全检查

在提交到 GitHub 前，确保：

- [ ] `.env.local` 已在 `.gitignore` 中
- [ ] 代码中没有硬编码的 API Key
- [ ] 敏感信息都使用环境变量

## 📝 部署后

1. **测试功能**：上传 PDF 测试参考文献提取
2. **自定义域名**（可选）：在 Vercel 设置中绑定自定义域名
3. **监控**：查看 Vercel Dashboard 的日志和分析

## ❓ 常见问题

### 部署失败？

1. 检查 Vercel 构建日志
2. 确保 `package.json` 中的依赖版本正确
3. 确保环境变量已正确配置

### API 调用失败？

1. 检查环境变量是否设置
2. 检查 API Key 是否有效
3. 查看 Vercel 的 Function 日志

## 🎉 完成！

部署成功后，你的应用将在 `https://你的项目名.vercel.app` 上运行。

