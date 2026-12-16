#!/usr/bin/env node
/**
 * 一键执行全链路发布准备与三端备份：
 * Obsidian 同步 -> 类型检查 -> 静态构建 -> Substack 发布包导出 -> 离线快照与 Obsidian 镜像备份
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/sync-config.json'), 'utf8'));
const mirrorDir = config.obsidianBackupMirror;

function run(cmd, args) {
  console.log(`\n==> ${cmd} ${args.join(' ')}`);
  execFileSync(cmd, args, { stdio: 'inherit', cwd: ROOT });
}

run('pnpm', ['run', 'sync:obsidian']);
run('pnpm', ['run', 'check']);
run('pnpm', ['run', 'build']);
run('pnpm', ['run', 'export:substack']);
run('node', ['scripts/backup-snapshot.mjs', ...(mirrorDir ? ['--obsidian-mirror', mirrorDir] : [])]);
