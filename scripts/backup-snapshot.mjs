#!/usr/bin/env node
/**
 * 全站内容与三端归档快照脚本
 * 打包 Markdown 原文、配图、配置与 Substack 导出包为带 SHA-256 校验的 ZIP 归档，
 * 并可选镜像 Markdown 至 Obsidian Vault 备份文件夹。
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import AdmZip from 'adm-zip';

const ROOT = process.cwd();
const BACKUPS_DIR = path.join(ROOT, 'backups');

const argv = process.argv.slice(2);
const mirrorIdx = argv.indexOf('--obsidian-mirror');
const OBSIDIAN_MIRROR = mirrorIdx >= 0 ? argv[mirrorIdx + 1] : null;

function collectFiles(relBase) {
  const absBase = path.join(ROOT, relBase);
  if (!fs.existsSync(absBase)) return [];
  const results = [];
  const walk = (current) => {
    const stat = fs.statSync(current);
    if (stat.isFile()) {
      results.push(path.relative(ROOT, current));
      return;
    }
    for (const entry of fs.readdirSync(current)) {
      if (entry === '.DS_Store') continue;
      walk(path.join(current, entry));
    }
  };
  walk(absBase);
  return results.sort();
}

function main() {
  fs.mkdirSync(BACKUPS_DIR, { recursive: true });
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const zipName = `pi-sumulige-backup-${stamp}.zip`;
  const zipPath = path.join(BACKUPS_DIR, zipName);

  const includeTargets = [
    'src/content/posts',
    'public/images/posts',
    'exports/substack',
    'src/site.config.ts',
    'scripts/sync-config.example.json',
    'wrangler.jsonc',
  ];

  const files = includeTargets.flatMap((t) => collectFiles(t));
  const zip = new AdmZip();
  const fileManifest = [];

  for (const relPath of files) {
    const absPath = path.join(ROOT, relPath);
    const buf = fs.readFileSync(absPath);
    const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
    const zipFolder = path.dirname(relPath);
    zip.addFile(relPath, buf);
    fileManifest.push({ path: relPath, bytes: buf.length, sha256: sha256.slice(0, 16) });
    void zipFolder;
  }

  const manifest = {
    createdAt: new Date().toISOString(),
    archive: `backups/${zipName}`,
    totalFiles: fileManifest.length,
    totalBytes: fileManifest.reduce((sum, f) => sum + f.bytes, 0),
    files: fileManifest,
  };

  zip.addFile('manifest.json', Buffer.from(JSON.stringify(manifest, null, 2) + '\n', 'utf8'));
  zip.writeZip(zipPath);

  fs.writeFileSync(path.join(BACKUPS_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  fs.writeFileSync(path.join(BACKUPS_DIR, '.gitkeep'), '', 'utf8');

  if (OBSIDIAN_MIRROR) {
    const mirrorPostsDir = path.join(OBSIDIAN_MIRROR, 'posts');
    fs.rmSync(mirrorPostsDir, { recursive: true, force: true });
    fs.mkdirSync(mirrorPostsDir, { recursive: true });
    for (const relPath of collectFiles('src/content/posts')) {
      fs.copyFileSync(path.join(ROOT, relPath), path.join(mirrorPostsDir, path.basename(relPath)));
    }
    fs.writeFileSync(
      path.join(OBSIDIAN_MIRROR, 'backup-manifest.json'),
      JSON.stringify(manifest, null, 2) + '\n',
      'utf8'
    );
  }

  console.log(
    JSON.stringify(
      {
        archive: manifest.archive,
        totalFiles: manifest.totalFiles,
        totalBytes: manifest.totalBytes,
        obsidianMirror: OBSIDIAN_MIRROR || null,
      },
      null,
      2
    )
  );
}

main();
