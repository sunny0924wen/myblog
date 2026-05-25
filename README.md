# MyBlog — 星穹之下

一个纯 HTML/CSS/JS 构建的个人博客，内置粒子动效、玻璃态 UI、深色模式，支持本地直接打开，也可部署到服务器并通过 API 动态加载文章数据。

---

## 目录结构

```
MyBlog/
├── index.html          # 主页面
├── server.js           # Node.js 后端服务
├── package.json        # 项目配置
├── README.md           # 本文件
├── css/
│   └── style.css       # 样式（CSS 变量驱动，修改 :root 即可换肤）
├── js/
│   └── main.js         # 前端交互逻辑 + API 数据加载
└── data/
    └── posts.json      # 文章数据（单文件管理，服务器直接读取）
```

---

## 一、本地使用

### 方式 A：双击打开（无需任何环境）

直接双击 `index.html`，浏览器即可打开博客。文章数据内嵌在 JS 中，不依赖网络。

### 方式 B：Node.js 服务器运行

```bash
# 1. 安装依赖（仅首次）
npm install

# 2. 启动服务
npm start
# 或指定端口: PORT=8080 npm start

# 3. 浏览器访问
# http://localhost:3000
```

---

## 二、API 接口说明

服务器模式提供以下 REST API：

| 方法 | 路径 | 说明 | 示例 |
|------|------|------|------|
| GET | `/api/posts` | 获取所有文章 | `?category=tech` 按分类筛选 |
| GET | `/api/posts/:id` | 获取单篇文章 | `/api/posts/1` |
| GET | `/api/tags` | 获取标签云 | 返回标签名 + 文章数 |
| GET | `/api/categories` | 获取分类列表 | 返回分类 + 文章数 |

前端在服务器环境下会自动从 `/api/posts` 加载数据；在本地双击模式下使用内置数据兜底。

---

## 三、部署到服务器

### 3.1 准备服务器

推荐以下平台，按个人需求选择：

| 平台 | 价格 | 适合人群 |
|------|------|----------|
| **阿里云 ECS** | ~50元/月起 | 国内首选，备案方便 |
| **腾讯云轻量应用服务器** | ~40元/月起 | 性价比高，自带面板 |
| **AWS EC2 (免费套餐)** | 第一年免费 | 海外用户 |
| **Vercel / Netlify** | 免费 | 纯静态托管（无需 Node 后端） |

> 购买时选择 **Linux 系统**（推荐 Ubuntu 22.04 或 CentOS 7.9）。

### 3.2 连接到服务器

```bash
# 在本地终端执行（替换为你的服务器 IP）
ssh root@你的服务器IP

# 首次登录需要输入购买时设置的密码
```

### 3.3 在服务器上搭建环境

```bash
# 1. 安装 Node.js（Ubuntu 示例）
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 2. 验证安装
node -v   # 应显示 v20.x.x
npm -v    # 应显示 10.x.x

# 3. 安装 Git（用于上传代码）
sudo apt-get install -y git

# 4. 安装 PM2（保持博客在后台持续运行）
sudo npm install -g pm2
```

### 3.4 上传博客代码

**方式 A：Git 上传**
```bash
# 在服务器上
cd /home
git clone 你的仓库地址 myblog
cd myblog
npm install
```

**方式 B：直接上传（从本机）**
```bash
# 在本机终端执行（替换为你的服务器IP）
scp -r "D:\新建文件夹 (5)" root@你的服务器IP:/home/myblog

# 然后在服务器上
cd /home/myblog
npm install
```

### 3.5 启动博客服务

```bash
# 使用 PM2 启动（推荐，崩溃自动重启）
pm2 start server.js --name myblog

# 设置开机自启
pm2 save
pm2 startup

# 查看运行状态
pm2 status
```

此时访问 `http://你的服务器IP:3000` 即可看到博客。

### 3.6 使用 Nginx 反向代理（可选，生产推荐）

PM2 直接暴露 3000 端口不够规范。建议用 Nginx 做一层代理：

```bash
# 安装 Nginx
sudo apt-get install -y nginx

# 创建配置文件
sudo nano /etc/nginx/sites-available/myblog
```

写入以下内容（把 `your-domain.com` 换成你的实际域名或服务器 IP）：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# 启用配置并重启
sudo ln -s /etc/nginx/sites-available/myblog /etc/nginx/sites-enabled/
sudo nginx -t          # 检查配置语法
sudo systemctl restart nginx

# 现在可以直接访问 http://你的服务器IP (80端口默认不需要写)
```

---

## 四、购买域名并绑定

### 4.1 购买域名

| 平台 | 价格 | 特点 |
|------|------|------|
| **阿里云 (万网)** | .com ~70元/年 | 国内首选 |
| **腾讯云 (DNSPod)** | .com ~70元/年 | 解析稳定 |
| **Namecheap** | .com ~$10/年 | 海外低价 |
| **Cloudflare** | 按成本价 | 附带免费 CDN |

购买后需要进行**实名认证**（国内平台要求），通常 1-3 个工作日审核。

### 4.2 域名解析（把域名指向服务器）

以阿里云为例：

1. 进入 **阿里云控制台 → 域名 → 域名列表**
2. 点击你的域名 → **解析设置 → 添加记录**
3. 添加两条记录：

| 记录类型 | 主机记录 | 记录值 | 说明 |
|----------|----------|--------|------|
| A | `@` | 你的服务器IP | 解析根域名 yourblog.com |
| A | `www` | 你的服务器IP | 解析 www.yourblog.com |

> DNS 解析生效需要 **1-10 分钟**，全球生效最长 48 小时。

### 4.3 配置 HTTPS（免费 SSL 证书）

```bash
# 安装 Certbot
sudo apt-get install -y certbot python3-certbot-nginx

# 自动配置 Nginx 并获取证书
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# 证书会在 90 天后到期，设置自动续期
sudo certbot renew --dry-run   # 测试自动续期
```

完成！现在你的博客通过 `https://your-domain.com` 即可访问。

---

## 五、常见部署方式对比

| 方案 | 成本 | 难度 | 适用场景 |
|------|------|------|----------|
| 双击 index.html | 免费 | 零 | 本机预览 |
| Vercel 静态托管 | 免费 | 低 | 纯静态展示，无需后端 |
| 腾讯云轻量 + PM2 | ~40元/月 | 中 | 有后端 API，自定义需求 |
| 阿里云 ECS + Nginx | ~50元/月 | 中高 | 完整掌控服务器 |

---

## 六、后续自定义指南

### 修改样式/配色

编辑 `css/style.css`，修改 `:root` 中的 CSS 变量：

```css
:root {
  --color-primary: #6366f1;   /* 主色调 */
  --color-accent: #f472b6;    /* 强调色 */
  --bg-body: #0f0f1a;         /* 背景色 */
  --font-sans: 'Segoe UI', ...;/* 字体 */
}
```

### 修改文章

编辑 `data/posts.json`，按照已有格式增删文章。服务器会自动读取最新内容（PM2 需要重启：`pm2 restart myblog`）。

### 修改个人信息

编辑 `index.html`：
- 博主名字 → `.hero-name` 中的文字
- 简介 → `phrases` 数组（在 `js/main.js` 搜索 `phrases`）
- 社交链接 → `.hero-socials` 中的 `<a>` 标签
- 头像 → 替换 `picsum.photos/200/200?random=99` 为你的头像 URL
- 页面标题 → `<title>` 标签
- 关于我 → `#about` 卡片中的文字

### 更换封面图

两种方式：
1. **替换 URL**：在 `data/posts.json` 中修改每篇文章的 `"cover"` 字段
2. **使用本地图片**：把图片放入项目目录，cover 值改为 `"/images/your-photo.jpg"`
