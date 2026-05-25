/**
 * server.js — 博客后端服务
 *
 * 启动方式:
 *   node server.js         默认端口 3000
 *   PORT=8080 node server.js  自定义端口
 *
 * API 接口:
 *   GET  /api/posts            获取所有文章
 *   GET  /api/posts/:id        获取单篇文章
 *   GET  /api/posts?category=  按分类筛选
 *   GET  /api/tags             获取标签云
 *   GET  /api/categories       获取分类列表
 *
 * 静态文件:
 *   所有 HTML/CSS/JS 从根目录直接托管
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 读取文章数据
function loadPosts() {
  const raw = fs.readFileSync(path.join(__dirname, 'data', 'posts.json'), 'utf-8');
  return JSON.parse(raw);
}

// ==========================================
// API 路由
// ==========================================

// 获取所有文章（支持 ?category= 筛选）
app.get('/api/posts', (req, res) => {
  try {
    let posts = loadPosts();
    const { category } = req.query;
    if (category) {
      posts = posts.filter((p) => p.category === category);
    }
    res.json({ success: true, data: posts, total: posts.length });
  } catch (err) {
    res.status(500).json({ success: false, message: '读取文章失败' });
  }
});

// 获取单篇文章
app.get('/api/posts/:id', (req, res) => {
  try {
    const posts = loadPosts();
    const post = posts.find((p) => p.id === parseInt(req.params.id));
    if (!post) {
      return res.status(404).json({ success: false, message: '文章不存在' });
    }
    res.json({ success: true, data: post });
  } catch (err) {
    res.status(500).json({ success: false, message: '读取文章失败' });
  }
});

// 获取标签云
app.get('/api/tags', (req, res) => {
  try {
    const posts = loadPosts();
    const tagCount = {};
    posts.forEach((p) => p.tags.forEach((t) => (tagCount[t] = (tagCount[t] || 0) + 1)));
    const tags = Object.entries(tagCount)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
    res.json({ success: true, data: tags });
  } catch (err) {
    res.status(500).json({ success: false, message: '读取标签失败' });
  }
});

// 获取分类列表
app.get('/api/categories', (req, res) => {
  try {
    const posts = loadPosts();
    const catCount = {};
    posts.forEach((p) => (catCount[p.category] = (catCount[p.category] || 0) + 1));
    const labels = { tech: '技术', life: '生活', notes: '笔记' };
    const categories = Object.entries(catCount).map(([key, count]) => ({
      key,
      label: labels[key] || key,
      count,
    }));
    res.json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, message: '读取分类失败' });
  }
});

// ==========================================
// 静态文件托管
// ==========================================

app.use(express.static(__dirname));

// SPA 回退 — 所有非 API 请求返回 index.html
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ success: false, message: '接口不存在' });
  }
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ==========================================
// 启动服务
// ==========================================

app.listen(PORT, () => {
  console.log('');
  console.log('  ✦ MyBlog 服务已启动 ✦');
  console.log(`  本地访问: http://localhost:${PORT}`);
  console.log(`  API 接口: http://localhost:${PORT}/api/posts`);
  console.log('');
});
