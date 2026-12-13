#!/usr/bin/env node
/* 部署前自检：站点里所有本地文件引用都不能以 / 开头，目标文件必须存在且大小写一致。
   GitHub Pages 区分大小写、通常部署在子路径下，这两点在本机（Windows、根目录预览）看不出来。
   用法：node scripts/check-paths.mjs [站点根目录]   默认检查本项目根目录，有问题时退出码为 1 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.argv[2] || fileURLToPath(new URL('..', import.meta.url));

const walk = (dir) => readdirSync(dir, { withFileTypes: true })
  .filter((entry) => !['.git', 'node_modules', 'scripts'].includes(entry.name))
  .flatMap((entry) => (entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]));

function existsExact(rel) {
  let current = root;
  for (const part of rel.split('/')) {
    const hit = readdirSync(current).find((name) => name === part);
    if (!hit) return false;
    current = join(current, hit);
  }
  return true;
}

const problems = [];
let count = 0;

for (const file of walk(root).filter((name) => /\.(html|css|js)$/.test(name))) {
  const rel = relative(root, file).split('\\').join('/');
  const text = readFileSync(file, 'utf8');
  const add = (raw) => {
    const ref = raw.trim().replace(/^["']|["']$/g, '').split(/[?#]/)[0];
    if (!ref || /^(https?:|mailto:|data:|#|javascript:)/i.test(ref)) return;
    count += 1;
    if (ref.startsWith('/')) {
      problems.push(`${rel}: 以 / 开头的绝对路径 "${ref}"，子路径部署后会 404`);
      return;
    }
    const target = posix.normalize(posix.join(posix.dirname(rel), ref));
    if (!existsExact(target)) problems.push(`${rel}: 找不到 "${ref}"（或大小写不一致），解析为 ${target}`);
  };

  if (file.endsWith('.html')) {
    for (const m of text.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/g)) add(m[1]);
    for (const m of text.matchAll(/url\(["']?([^"')]+)["']?\)/g)) add(m[1]);
  } else if (file.endsWith('.css')) {
    for (const m of text.matchAll(/url\(["']?([^"')]+)["']?\)/g)) add(m[1]);
    for (const m of text.matchAll(/@import\s+["']([^"']+)["']/g)) add(m[1]);
  } else {
    for (const m of text.matchAll(/\bfrom\s+["']([^"']+)["']/g)) add(m[1]);
    for (const m of text.matchAll(/\bimport\s*\(\s*["']([^"']+)["']/g)) add(m[1]);
    for (const m of text.matchAll(/\bimport\s+["']([^"']+)["']/g)) add(m[1]);
  }
}

console.log(`检查目录：${root}`);
console.log(`共检查 ${count} 处本地引用。`);
if (problems.length) {
  console.log(`\n发现 ${problems.length} 个问题：`);
  problems.forEach((problem) => console.log(`  - ${problem}`));
  process.exit(1);
}
console.log('没有问题：没有绝对路径，所有引用的文件都存在且大小写一致。');
