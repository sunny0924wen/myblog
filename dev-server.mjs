#!/usr/bin/env node
/* 本地预览服务器（零依赖）：node dev-server.mjs [端口] [根目录]
   默认地址 http://127.0.0.1:5178/，默认根目录是本脚本所在的目录。
   传入根目录可以模拟部署在子路径下的效果，例如指向克隆下来的仓库目录。 */
import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const port = Number(process.argv[2] || process.env.PORT || 5178);
const rootDir = process.argv[3] ? resolve(process.argv[3]) : fileURLToPath(new URL('.', import.meta.url));
const root = rootDir.endsWith(sep) ? rootDir : rootDir + sep;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end('Bad request');
    return;
  }

  /* 只允许访问本目录下的文件 */
  let file = resolve(root, `.${pathname}`);
  if (file !== root.slice(0, -1) && !file.startsWith(root)) {
    response.writeHead(403).end('Forbidden');
    return;
  }

  try {
    if (statSync(file).isDirectory()) file = resolve(file, 'index.html');
    statSync(file);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('404 Not Found');
    return;
  }

  response.writeHead(200, {
    'Content-Type': types[extname(file).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  createReadStream(file).pipe(response);
}).listen(port, '127.0.0.1', () => {
  console.log(`Kanso 预览地址：http://127.0.0.1:${port}/`);
});
