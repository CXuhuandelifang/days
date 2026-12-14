# Days 极简静态博客

基于 **Astro** 构建的免费、极简、零后端静态博客，内置 **GitHub Pages** 自动部署工作流。

## 特性

- 极简纸张风格，支持深色 / 浅色模式自动适配与手动切换
- 文章分类、标签页、按年份归档、置顶文章、草稿预览
- 纯静态站内实时搜索（支持标题、分类、标签与正文检索，按 `/` 快捷键直达）
- 自动生成 RSS 订阅（`/rss.xml`）与 Sitemap（`/sitemap-index.xml`）
- 内置不蒜子（Busuanzi）免费访问统计与 Giscus（GitHub Discussions）免费评论支持
- 开箱即用的 GitHub Actions 自动部署（`.github/workflows/deploy.yml`）

## 本地开发命令

```bash
pnpm install      # 安装依赖
pnpm dev          # 启动本地预览（默认 http://localhost:4321）
pnpm check        # TypeScript 与 Astro 类型检查
pnpm build        # 构建静态文件到 dist/
pnpm preview      # 本地预览构建产物
```

## 常用文件说明

- `src/site.config.ts`：网站标题、作者资料、导航、统计与 Giscus 评论配置
- `src/content/posts/`：Markdown 文章存放目录
- `src/pages/about.astro`：关于页面内容
- `.github/workflows/deploy.yml`：GitHub Pages 自动部署流程
