#!/usr/bin/env node
/**
 * 网站文章 -> Substack 发布就绪包导出脚本
 * 输出：
 *   exports/substack/<slug>.html  (ProseMirror 兼容语义 HTML，绝对 HTTPS 图链)
 *   exports/substack/<slug>.md    (带绝对图链的干净 Markdown)
 * 可选：--slug <slug> --copy 在 macOS 上写入富文本剪贴板，Substack 草稿箱直接 Cmd+V。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import matter from 'gray-matter';
import { marked } from 'marked';

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, 'src/content/posts');
const OUT_DIR = path.join(ROOT, 'exports/substack');
const SITE_URL = 'https://pi.sumulige.com';

const argv = process.argv.slice(2);
const slugIdx = argv.indexOf('--slug');
const TARGET_SLUG = slugIdx >= 0 ? argv[slugIdx + 1] : null;
const COPY_RICH = argv.includes('--copy');

function absolutizeUrls(markdown) {
  return markdown
    .replace(/!\[([^\]]*)\]\((\/[^)\s]+)\)/g, (_, alt, p) => `![${alt}](${SITE_URL}${p})`)
    .replace(/(?<!!)\[([^\]]+)\]\((\/[^)\s]+)\)/g, (_, label, p) => `[${label}](${SITE_URL}${p})`);
}

function preprocessForSubstack(markdown, slug) {
  let md = absolutizeUrls(markdown);
  // Substack ProseMirror does not natively render Mermaid diagrams; convert cleanly with canonical link.
  md = md.replace(/```mermaid\s*[\s\S]*?```/g, () => {
    return `> **架构图说明**：Substack 邮件端暂不支持 Mermaid 矢量图，完整交互式原图见原文：[${SITE_URL}/posts/${slug}](${SITE_URL}/posts/${slug})`;
  });
  return md;
}

function buildSubstackHtml(data, bodyMd, slug) {
  const canonicalUrl = `${SITE_URL}/posts/${slug}`;
  const htmlBody = marked.parse(bodyMd, { gfm: true, breaks: false });
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <title>${data.title}</title>
</head>
<body>
  <h1>${data.title}</h1>
  ${data.summary ? `<p><em>${data.summary}</em></p>` : ''}
  ${htmlBody}
  <hr />
  <p>原文与完整公式/图表归档发布于 <a href="${canonicalUrl}">${canonicalUrl}</a>。</p>
</body>
</html>
`;
}

function copyHtmlToMacClipboard(htmlString) {
  const rtfBuffer = execFileSync('textutil', ['-convert', 'rtf', '-format', 'html', '-stdin', '-stdout'], {
    input: htmlString,
  });
  execFileSync('pbcopy', [], { input: rtfBuffer });
}

function main() {
  if (!fs.existsSync(POSTS_DIR)) {
    console.error(`Posts directory missing: ${POSTS_DIR}`);
    process.exit(1);
  }
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
    .sort();

  const exported = [];
  for (const file of files) {
    const slug = file.replace(/\.(md|mdx)$/, '');
    if (TARGET_SLUG && slug !== TARGET_SLUG) continue;

    const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
    const { data, content } = matter(raw);
    if (data.draft === true) continue;

    const cleanMd = preprocessForSubstack(content, slug);
    const fullMd = `# ${data.title}\n\n> ${data.summary || ''}\n\n${cleanMd}\n\n---\n\n原文发布于 [pi.sumulige.com/posts/${slug}](${SITE_URL}/posts/${slug})\n`;
    const fullHtml = buildSubstackHtml(data, cleanMd, slug);

    const htmlPath = path.join(OUT_DIR, `${slug}.html`);
    const mdPath = path.join(OUT_DIR, `${slug}.md`);
    fs.writeFileSync(htmlPath, fullHtml, 'utf8');
    fs.writeFileSync(mdPath, fullMd, 'utf8');

    exported.push({
      slug,
      title: data.title,
      date: data.date,
      html: `exports/substack/${slug}.html`,
      markdown: `exports/substack/${slug}.md`,
      canonicalUrl: `${SITE_URL}/posts/${slug}`,
    });

    if (COPY_RICH && TARGET_SLUG === slug && process.platform === 'darwin') {
      copyHtmlToMacClipboard(fullHtml);
      console.error(`Copied rich text for "${slug}" to macOS clipboard.`);
    }
  }

  fs.writeFileSync(
    path.join(OUT_DIR, 'index.json'),
    JSON.stringify({ exportedAt: new Date().toISOString(), count: exported.length, items: exported }, null, 2) + '\n',
    'utf8'
  );

  console.log(JSON.stringify({ exportedCount: exported.length, outDir: 'exports/substack', items: exported }, null, 2));
}

main();
