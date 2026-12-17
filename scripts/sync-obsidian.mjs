#!/usr/bin/env node
/**
 * Obsidian -> Astro Content Collection 同步脚本
 * 原则：只读源 Vault，绝不修改 Obsidian 原稿；清洗本机路径；自动搬运并转为高清 WebP 提速 LCP。
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import matter from 'gray-matter';
import sharp from 'sharp';

const ROOT = process.cwd();
const CONFIG_PATH = path.join(ROOT, 'scripts/sync-config.json');
const POSTS_DIR = path.join(ROOT, 'src/content/posts');
const IMAGES_DIR = path.join(ROOT, 'public/images/posts');
const MANIFEST_PATH = path.join(ROOT, '.obsidian-sync-manifest.json');

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has('--dry-run');
const SCAN_VAULT = !args.has('--curated-only');

function formatDateIso(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  const str = String(value || '').trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) return str.slice(0, 10);
  const parsed = new Date(str);
  if (!Number.isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10);
  return new Date().toISOString().slice(0, 10);
}

function slugify(input) {
  const cleaned = input
    .toLowerCase()
    .replace(/['"`]/g, '')
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (cleaned && /^[a-z0-9-]+$/.test(cleaned)) return cleaned;
  const hash = crypto.createHash('sha1').update(input).digest('hex').slice(0, 8);
  return `note-${hash}`;
}

function estimateReadingStats(markdown) {
  const stripped = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_~|$-]/g, ' ');
  const cjkCount = (stripped.match(/[\u4e00-\u9fff]/g) || []).length;
  const latinWords = (stripped.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length;
  const wordCount = cjkCount + latinWords;
  const readingMinutes = Math.max(1, Math.ceil(cjkCount / 380 + latinWords / 220));
  return { wordCount, readingMinutes };
}

function stripLeadingH1(content) {
  const lines = content.replace(/^\uFEFF/, '').split(/\r?\n/);
  let i = 0;
  while (i < lines.length && lines[i].trim() === '') i++;
  if (i < lines.length && /^#\s+/.test(lines[i])) {
    lines.splice(i, 1);
    while (i < lines.length && lines[i].trim() === '') lines.splice(i, 1);
  }
  return lines.join('\n').trim() + '\n';
}

function findImageFile(rawRef, sourceDir, vaultRoot, imageAliases = {}) {
  const decoded = decodeURIComponent(rawRef.split('|')[0].trim());
  const aliasTarget = imageAliases[decoded] || imageAliases[path.basename(decoded)];
  const candidates = [];

  if (aliasTarget) {
    candidates.push(path.isAbsolute(aliasTarget) ? aliasTarget : path.resolve(sourceDir, aliasTarget));
  }
  candidates.push(path.resolve(sourceDir, decoded));
  candidates.push(path.resolve(sourceDir, path.basename(decoded)));
  if (vaultRoot) {
    candidates.push(path.join(vaultRoot, '附件', path.basename(decoded)));
    candidates.push(path.join(vaultRoot, 'attachments', path.basename(decoded)));
  }

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

function safeAssetFilename(filePath, targetExt) {
  const ext = targetExt || path.extname(filePath).toLowerCase();
  const base = path
    .basename(filePath, path.extname(filePath))
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (base) return `${base}${ext}`;
  const hash = crypto.createHash('sha1').update(path.basename(filePath)).digest('hex').slice(0, 8);
  return `img-${hash}${ext}`;
}

async function optimizeAndCopyImage(found, slug) {
  const ext = path.extname(found).toLowerCase();
  const rasterizable = ext === '.png' || ext === '.jpg' || ext === '.jpeg';
  const safeName = safeAssetFilename(found, rasterizable ? '.webp' : ext);
  const destDir = path.join(IMAGES_DIR, slug);
  const destFile = path.join(destDir, safeName);

  if (!DRY_RUN) {
    fs.mkdirSync(destDir, { recursive: true });
    if (rasterizable) {
      await sharp(found)
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 86, effort: 5 })
        .toFile(destFile);
    } else {
      fs.copyFileSync(found, destFile);
    }
  }
  return { from: path.basename(found), to: `/images/posts/${slug}/${safeName}` };
}

async function transformMarkdown(rawBody, { slug, sourceDir, vaultRoot, imageAliases, slugByTitle, warnings }) {
  let body = stripLeadingH1(rawBody);
  const copiedImages = [];
  const pending = [];

  const registerImage = (ref, altText = '') => {
    if (/^https?:\/\//i.test(ref) || ref.startsWith('/images/')) {
      return `![${altText}](${ref})`;
    }
    const found = findImageFile(ref, sourceDir, vaultRoot, imageAliases);
    if (!found) {
      warnings.push(`[${slug}] Missing image asset: ${ref}`);
      return `![${altText || path.basename(ref)}](${ref})`;
    }
    const ext = path.extname(found).toLowerCase();
    const rasterizable = ext === '.png' || ext === '.jpg' || ext === '.jpeg';
    const safeName = safeAssetFilename(found, rasterizable ? '.webp' : ext);
    pending.push({ found, slug });
    return `![${altText || path.basename(safeName, path.extname(safeName))}](/images/posts/${slug}/${safeName})`;
  };

  // 1. Obsidian image embeds ![[file.png|alt]]
  body = body.replace(/!\[\[([^\]]+)\]\]/g, (_, inner) => {
    const [target, alt] = inner.split('|').map((s) => s.trim());
    return registerImage(target, alt || '');
  });

  // 2. Standard markdown images ![alt](path "optional title")
  body = body.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, (_, alt, ref) => {
    return registerImage(ref, alt);
  });

  // 3. Obsidian wikilinks [[Target|Label]] or [[Target]]
  body = body.replace(/(?<!!)\[\[([^\]]+)\]\]/g, (_, inner) => {
    const [targetRaw, alias] = inner.split('|').map((s) => s.trim());
    const targetName = targetRaw.split('#')[0].trim();
    const label = alias || targetName;
    const matchedSlug = slugByTitle.get(targetName.toLowerCase());
    if (matchedSlug) {
      return `[${label}](/posts/${matchedSlug})`;
    }
    return label;
  });

  // 4. Strip accidental local file:// links to prevent private host path leakage
  body = body.replace(/\[([^\]]+)\]\(file:\/\/\/[^)]+\)/g, '$1');

  const seen = new Set();
  for (const job of pending) {
    if (seen.has(job.found)) continue;
    seen.add(job.found);
    copiedImages.push(await optimizeAndCopyImage(job.found, job.slug));
  }

  return { body, copiedImages };
}

function scanPublishFlaggedNotes(dirs, publishKey, existingSources) {
  const discovered = [];
  const walk = (dir, depth = 0) => {
    if (depth > 4 || !fs.existsSync(dir)) return;
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath, depth + 1);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        if (existingSources.has(path.resolve(fullPath))) continue;
        try {
          const head = fs.readFileSync(fullPath, 'utf8');
          if (!head.startsWith('---')) continue;
          const parsed = matter(head);
          if (parsed.data?.[publishKey] === true && parsed.data?.draft !== true) {
            const baseName = path.basename(fullPath, '.md');
            discovered.push({
              slug: parsed.data.slug || slugify(baseName),
              source: fullPath,
              title: parsed.data.title || baseName,
              summary: parsed.data.summary || parsed.data.description || '',
              date: formatDateIso(parsed.data.date || fs.statSync(fullPath).mtime),
              tier: parsed.data.tier || 'note',
              category: parsed.data.category || 'notes',
              topic: parsed.data.topic || '笔记',
              tags: Array.isArray(parsed.data.tags) ? parsed.data.tags : [],
              isNew: Boolean(parsed.data.isNew),
              substackUrl: parsed.data.substackUrl,
            });
          }
        } catch {
          // Ignore malformed frontmatter in unrelated vault notes
        }
      }
    }
  };
  for (const dir of dirs) walk(dir, 0);
  return discovered;
}

async function main() {
  if (!fs.existsSync(CONFIG_PATH)) {
    console.error(`Missing config: ${CONFIG_PATH} (copy from scripts/sync-config.example.json)`);
    process.exit(1);
  }
  const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  const curated = config.curatedEntries || [];
  const existingSources = new Set(curated.map((e) => path.resolve(e.source)));

  const scanned = SCAN_VAULT
    ? scanPublishFlaggedNotes(config.publishScanDirs || [], config.publishFrontmatterKey || 'publish', existingSources)
    : [];

  const allEntries = [...curated, ...scanned];
  const slugByTitle = new Map();
  for (const item of allEntries) {
    slugByTitle.set(item.title.toLowerCase(), item.slug);
    slugByTitle.set(path.basename(item.source, '.md').toLowerCase(), item.slug);
  }

  if (!DRY_RUN) {
    fs.rmSync(POSTS_DIR, { recursive: true, force: true });
    fs.rmSync(IMAGES_DIR, { recursive: true, force: true });
    fs.mkdirSync(POSTS_DIR, { recursive: true });
    fs.mkdirSync(IMAGES_DIR, { recursive: true });
  }

  const manifest = {
    syncedAt: new Date().toISOString(),
    dryRun: DRY_RUN,
    entries: [],
    warnings: [],
  };

  for (const item of allEntries) {
    if (!fs.existsSync(item.source)) {
      manifest.warnings.push(`[${item.slug}] Source file not found: ${item.source}`);
      continue;
    }

    const raw = fs.readFileSync(item.source, 'utf8');
    const parsed = matter(raw);
    const sourceDir = path.dirname(item.source);

    const { body, copiedImages } = await transformMarkdown(parsed.content, {
      slug: item.slug,
      sourceDir,
      vaultRoot: config.obsidianVault,
      imageAliases: item.imageAliases || {},
      slugByTitle,
      warnings: manifest.warnings,
    });

    const stats = estimateReadingStats(body);
    const summary =
      item.summary ||
      parsed.data?.summary ||
      parsed.data?.description ||
      body
        .replace(/[#>*_`[\]()]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 140);

    const frontmatter = {
      title: item.title || parsed.data?.title || item.slug,
      summary,
      date: formatDateIso(item.date || parsed.data?.date || new Date()),
      tier: item.tier || 'note',
      category: item.category || 'essay',
      topic: item.topic || '随笔',
      tags: item.tags || [],
      isNew: Boolean(item.isNew),
      draft: false,
      readingMinutes: stats.readingMinutes,
      wordCount: stats.wordCount,
      githubPath: `src/content/posts/${item.slug}.md`,
      canonicalSource: 'obsidian',
      ...(item.substackUrl ? { substackUrl: item.substackUrl } : {}),
    };

    const output = matter.stringify(body, frontmatter);
    const outPath = path.join(POSTS_DIR, `${item.slug}.md`);

    if (!DRY_RUN) {
      fs.writeFileSync(outPath, output, 'utf8');
    }

    manifest.entries.push({
      slug: item.slug,
      title: frontmatter.title,
      tier: frontmatter.tier,
      wordCount: stats.wordCount,
      readingMinutes: stats.readingMinutes,
      images: copiedImages.length,
      sha256: crypto.createHash('sha256').update(output).digest('hex').slice(0, 12),
    });
  }

  if (!DRY_RUN) {
    fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  }

  console.log(JSON.stringify(manifest, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
