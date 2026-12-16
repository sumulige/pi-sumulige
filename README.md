# sumulige (π) — `pi.sumulige.com`

面向长期研究与长文写作的个人网站，参考 [pi.website](https://www.pi.website/) 档案纸质极简视觉语言，基于 **Astro Static Output + Cloudflare Workers Static Assets** 构建，并打通 **Obsidian / GitHub / Substack** 三端发布与备份闭环。

## 核心特性

- **视觉与排版**：温润档案纸底色 `#F5F4EF`、三字体层级（自托管 `Newsreader` 衬线 + `Source Sans 3` 长文正文字体 + 等宽元数据）、首页左置不对称三档时间轴卡片、长文页居中 `768px` 黄金列宽。
- **流阅读体验**：
  - 顶部 2px 墨黑阅读进度条 + Astro View Transitions 零白屏过渡
  - `xl:` 左侧 Sticky 实时跟随目录（IntersectionObserver 高亮）
  - 专属 `/stream` 连续流阅读页（支持「全文沉浸流 / 摘要速览流」切换与主题筛选）
  - 键盘快捷键：`⌘K` 全站瞬时全文搜索、`j/k` 跳转小节、`[/]` 切篇、`f` Zen 专注阅读、`t` 回顶
  - KaTeX 数学公式、Mermaid 档案风矢量图、Shiki 代码复制、图片灯箱缩放
- **SEO 与机器可读协议**：全静态预渲染 HTML、Canonical、OpenGraph/Twitter、JSON-LD（`WebSite`/`Person`/`BlogPosting`/`BreadcrumbList`）、每篇专属 `/og/<slug>.svg`、`/sitemap-index.xml`、`/robots.txt`、`/rss.xml`、`/llms.txt`。
- **Cloudflare Workers 部署**：`wrangler.jsonc` 配置 Workers Static Assets、Custom Domain (`pi.sumulige.com`)、`observability.enabled + traces.enabled` 与安全缓存 `_headers`。

## 常用命令

```bash
# 1. 从 Obsidian Vault 同步白名单与 publish: true 笔记（只读，不修改原稿）
pnpm run sync:obsidian

# 2. 本地开发与构建检查
pnpm run dev
pnpm run check
pnpm run build

# 3. 本地 Cloudflare Workers 运行时预览
pnpm run cf:dev

# 4. Cloudflare Workers 部署预检与上线（上线需先登录 wrangler 或配置 CLOUDFLARE_API_TOKEN）
pnpm run cf:dry-run
pnpm run cf:deploy

# 5. Substack 发布导出（输出 exports/substack/<slug>.html 与 .md；--copy 写入 macOS 富文本剪贴板）
pnpm run export:substack
pnpm run export:substack -- --slug robot-learning-engineer-from-first-principles --copy

# 6. Substack 反向导入与备份（支持 RSS 增量或官方 Export ZIP 全量归档）
pnpm run import:substack -- --rss https://<handle>.substack.com/feed --obsidian-mirror ~/Documents/sumulige/归档/Substack
pnpm run import:substack -- --zip ~/Downloads/substack-export.zip

# 7. 全站离线归档快照（生成 backups/pi-sumulige-backup-*.zip 与 SHA-256 manifest.json）
pnpm run backup:snapshot

# 8. 一键串联同步、构建、Substack 导出与离线/Obsidian 镜像备份
pnpm run publish:all
```

> 本地同步配置：`cp scripts/sync-config.example.json scripts/sync-config.json` 并按本机 Obsidian Vault 路径填写（`scripts/sync-config.json` 已列入 `.gitignore`，不会进入公开仓库）。
