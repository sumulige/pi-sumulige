#!/usr/bin/env node
/**
 * Substack -> 本地网站 / Obsidian / GitHub 双向导入与备份脚本
 * 模式 1 (RSS 增量): node scripts/import-substack.mjs --rss https://<handle>.substack.com/feed [--obsidian-mirror /path]
 * 模式 2 (官方全量导出 ZIP): node scripts/import-substack.mjs --zip ~/Downloads/substack-export.zip [--obsidian-mirror /path]
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import matter from 'gray-matter';
import TurndownService from 'turndown';
import { XMLParser } from 'fast-xml-parser';
import AdmZip from 'adm-zip';

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, 'src/content/posts');

const argv = process.argv.slice(2);
function getArg(flag) {
  const idx = argv.indexOf(flag);
  return idx >= 0 ? argv[idx + 1] : null;
}

const RSS_URL = getArg('--rss');
const ZIP_PATH = getArg('--zip');
const OBSIDIAN_MIRROR = getArg('--obsidian-mirror');
const DRY_RUN = argv.includes('--dry-run');

function createTurndown() {
  const td = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced',
    bulletListMarker: '-',
  });
  td.remove(['script', 'style', 'iframe']);
  return td;
}

function cleanSubstackHtml(html) {
  return String(html || '')
    .replace(/<div[^>]*class="[^"]*subscription-widget[^"]*"[\s\S]*?<\/div>/gi, '')
    .replace(/<p[^>]*class="[^"]*button-wrapper[^"]*"[\s\S]*?<\/p>/gi, '');
}

function slugFromTitleOrLink(title, link) {
  if (link) {
    const match = String(link).match(/\/p\/([a-z0-9-]+)/i);
    if (match) return `substack-${match[1].toLowerCase()}`;
  }
  const ascii = String(title || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (ascii) return `substack-${ascii}`;
  return `substack-${crypto.createHash('sha1').update(String(title || Date.now())).digest('hex').slice(0, 8)}`;
}

function savePost({ slug, title, summary, date, substackUrl, markdownBody }) {
  const frontmatter = {
    title,
    summary: summary || markdownBody.replace(/[#>*_`[\]()]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140),
    date: String(date).slice(0, 10),
    tier: 'note',
    category: 'essay',
    topic: 'Substack 归档',
    tags: ['Substack'],
    isNew: false,
    draft: false,
    githubPath: `src/content/posts/${slug}.md`,
    canonicalSource: 'substack',
    ...(substackUrl ? { substackUrl } : {}),
  };

  const doc = matter.stringify(markdownBody.trim() + '\n', frontmatter);
  if (!DRY_RUN) {
    fs.mkdirSync(POSTS_DIR, { recursive: true });
    fs.writeFileSync(path.join(POSTS_DIR, `${slug}.md`), doc, 'utf8');
    if (OBSIDIAN_MIRROR) {
      fs.mkdirSync(OBSIDIAN_MIRROR, { recursive: true });
      fs.writeFileSync(path.join(OBSIDIAN_MIRROR, `${slug}.md`), doc, 'utf8');
    }
  }
  return { slug, title, date: frontmatter.date, mirrored: Boolean(OBSIDIAN_MIRROR) };
}

async function importFromRss(feedUrl) {
  const res = await fetch(feedUrl, { headers: { 'user-agent': 'pi-sumulige-sync/1.0' } });
  if (!res.ok) throw new Error(`RSS fetch failed: HTTP ${res.status}`);
  const xml = await res.text();
  const parser = new XMLParser({ ignoreAttributes: false, parseTagValue: false });
  const parsed = parser.parse(xml);
  const rawItems = parsed?.rss?.channel?.item || [];
  const items = Array.isArray(rawItems) ? rawItems : [rawItems];
  const td = createTurndown();

  const results = [];
  for (const item of items) {
    const title = item.title || 'Untitled';
    const link = item.link || '';
    const pubDate = item.pubDate ? new Date(item.pubDate).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);
    const rawHtml = item['content:encoded'] || item.description || '';
    const markdownBody = td.turndown(cleanSubstackHtml(rawHtml));
    const slug = slugFromTitleOrLink(title, link);
    results.push(
      savePost({
        slug,
        title,
        summary: item.description ? td.turndown(String(item.description)).slice(0, 160) : '',
        date: pubDate,
        substackUrl: link || undefined,
        markdownBody,
      })
    );
  }
  return results;
}

function parseSimpleCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      if (row.some((v) => v.length > 0)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  if (rows.length === 0) return [];
  const header = rows[0];
  return rows.slice(1).map((r) => Object.fromEntries(header.map((h, idx) => [h.trim(), r[idx] ?? ''])));
}

function importFromZip(zipFilePath) {
  if (!fs.existsSync(zipFilePath)) throw new Error(`ZIP not found: ${zipFilePath}`);
  const zip = new AdmZip(zipFilePath);
  const postsCsvEntry = zip.getEntry('posts.csv');
  const td = createTurndown();
  const metaById = new Map();

  if (postsCsvEntry) {
    const records = parseSimpleCsv(postsCsvEntry.getData().toString('utf8'));
    for (const rec of records) {
      if (rec.post_id) metaById.set(rec.post_id, rec);
    }
  }

  const results = [];
  for (const entry of zip.getEntries()) {
    if (!entry.entryName.startsWith('posts/') || !entry.entryName.endsWith('.html')) continue;
    const baseId = path.basename(entry.entryName, '.html');
    const meta = metaById.get(baseId) || {};
    if (meta.is_published && meta.is_published.toLowerCase() === 'false') continue;

    const html = entry.getData().toString('utf8');
    const title = meta.title || baseId;
    const date = meta.post_date ? new Date(meta.post_date).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);
    const markdownBody = td.turndown(cleanSubstackHtml(html));
    const slug = slugFromTitleOrLink(title, meta.canonical_url || '');

    results.push(
      savePost({
        slug,
        title,
        summary: meta.subtitle || '',
        date,
        substackUrl: meta.canonical_url || undefined,
        markdownBody,
      })
    );
  }
  return results;
}

async function main() {
  if (!RSS_URL && !ZIP_PATH) {
    console.log(
      JSON.stringify(
        {
          usage: [
            'pnpm run import:substack -- --rss https://<handle>.substack.com/feed [--obsidian-mirror /path]',
            'pnpm run import:substack -- --zip ~/Downloads/substack-export.zip [--obsidian-mirror /path]',
          ],
        },
        null,
        2
      )
    );
    process.exit(0);
  }

  const imported = RSS_URL ? await importFromRss(RSS_URL) : importFromZip(ZIP_PATH);
  console.log(JSON.stringify({ mode: RSS_URL ? 'rss' : 'zip', dryRun: DRY_RUN, count: imported.length, items: imported }, null, 2));
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
