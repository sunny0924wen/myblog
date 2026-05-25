/* ================================================================
   main.js — 华丽的交互逻辑
   ================================================================ */

// ============================
// 🎲 粒子背景系统
// ============================

const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 60;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = document.documentElement.scrollHeight;
}

function createParticles() {
  particles = [];
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.5 + 0.1,
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const baseColor = isLight ? '99, 102, 241' : '199, 180, 255';

  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;

    // 边界回弹
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    // 连线
    for (let j = i + 1; j < particles.length; j++) {
      const dx = p.x - particles[j].x;
      const dy = p.y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(${baseColor}, ${0.06 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${baseColor}, ${p.opacity})`;
    ctx.fill();
  });

  requestAnimationFrame(() => {
    resizeCanvas();
    drawParticles();
  });
}

resizeCanvas();
createParticles();
drawParticles();

window.addEventListener('resize', () => {
  resizeCanvas();
  createParticles();
});

// ============================
// ⚙ 数据加载配置
// ============================
// API_BASE: 服务器部署时留空（使用相对路径），本地开发可设为 'http://localhost:3000'
// 如果前端和 API 不在同一域名，请改为完整地址，如 'https://api.yourblog.com'
const API_BASE = '';

// 是否优先从 API 加载数据（服务器部署时自动启用）
const USE_API = !window.location.protocol.startsWith('file');

// ============================
// 📝 博客数据 — 本地兜底数据（API 不可用时使用）
// ============================

const fallbackPosts = [
  {
    id: 1,
    title: '使用 CSS Grid 构建现代网页布局',
    slug: 'css-grid-layout',
    category: 'tech',
    date: '2026-05-20',
    cover: 'https://picsum.photos/seed/grid/800/400',
    excerpt: 'CSS Grid 是现代网页布局的利器。本文从基础概念出发，带你掌握 Grid 的核心用法与实战技巧。',
    tags: ['CSS', '前端', '布局'],
    content: `
      <p>CSS Grid Layout 是 CSS 中最强大的布局系统。它是一个二维系统，可以同时处理列和行。</p>
      <h2>基本概念</h2>
      <p>Grid 容器通过 <code>display: grid</code> 声明。容器内的直接子元素自动成为 Grid Items。</p>
      <img src="https://picsum.photos/seed/layout/700/350" alt="CSS Grid 布局示意">
      <h3>定义列与行</h3>
      <p>使用 <code>grid-template-columns</code> 和 <code>grid-template-rows</code> 来定义网格结构：</p>
      <pre><code>.container {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  grid-template-rows: auto 1fr auto;
  gap: 1rem;
}</code></pre>
      <h2>fr 单位</h2>
      <p><code>fr</code> 是 "fraction"（份数）的缩写，表示网格容器中可用空间的一份。</p>
      <blockquote>使用 fr 单位可以避免繁琐的百分比计算，让布局更加灵活。</blockquote>
      <h2>响应式布局</h2>
      <p>结合 <code>auto-fit</code> 和 <code>minmax()</code>，无需媒体查询即可创建响应式网格：</p>
      <pre><code>.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}</code></pre>
      <hr>
      <p>掌握了这些基础，你就可以用 Grid 轻松实现各种复杂的页面布局了。</p>
    `,
  },
  {
    id: 2,
    title: 'JavaScript 异步编程：从回调到 async/await',
    slug: 'js-async-programming',
    category: 'tech',
    date: '2026-05-15',
    cover: 'https://picsum.photos/seed/async/800/400',
    excerpt: '理解 JavaScript 的异步编程演进——回调函数、Promise、async/await 的来龙去脉与最佳实践。',
    tags: ['JavaScript', '异步', 'ES6'],
    content: `
      <p>JavaScript 是单线程语言，异步编程是它的核心能力之一。本文梳理异步编程的演进历程。</p>
      <h2>回调时代</h2>
      <p>最早的异步处理依靠回调函数：</p>
      <pre><code>fetchData('/api/user', function(err, data) {
  if (err) return console.error(err);
  console.log(data);
});</code></pre>
      <p>但多层嵌套会导致著名的「回调地狱」，代码难以阅读和维护。</p>
      <h2>Promise</h2>
      <p>ES6 引入的 Promise 解决了回调嵌套问题：</p>
      <pre><code>fetchData('/api/user')
  .then(data => processData(data))
  .then(result => saveResult(result))
  .catch(err => console.error(err));</code></pre>
      <blockquote>Promise 有三种状态：pending、fulfilled、rejected。一旦状态改变就不可逆转。</blockquote>
      <h2>async / await</h2>
      <p>ES2017 带来了语法糖，让异步代码看起来像同步代码：</p>
      <pre><code>async function loadUser() {
  try {
    const data = await fetchData('/api/user');
    const result = await processData(data);
    return await saveResult(result);
  } catch (err) {
    console.error(err);
  }
}</code></pre>
      <p>现在这是写异步代码的推荐方式。</p>
    `,
  },
  {
    id: 3,
    title: '我的 2026 上半年阅读清单',
    slug: 'reading-list-2026',
    category: 'life',
    date: '2026-05-10',
    cover: 'https://picsum.photos/seed/reading/800/400',
    excerpt: '分享一下这半年来读过的好书，涵盖技术、设计与个人成长。',
    tags: ['阅读', '书单', '生活'],
    content: `
      <p>阅读是我生活中不可或缺的部分。以下是今年上半年读过并值得推荐的几本书。</p>
      <img src="https://picsum.photos/seed/bookshelf/700/350" alt="书架">
      <h2>技术类</h2>
      <h3>《Designing Data-Intensive Applications》</h3>
      <p>这本书被誉为分布式系统领域的圣经。它系统地讲解了数据系统背后的核心原理，从存储引擎到分布式一致性，每一章都值得反复阅读。</p>
      <h3>《A Philosophy of Software Design》</h3>
      <p>John Ousterhout 的这本书很薄，但每一页都是精华。"Deep modules" 的概念让我重新思考了什么是好的抽象。</p>
      <h2>非技术类</h2>
      <h3>《思考，快与慢》</h3>
      <p>丹尼尔·卡尼曼的经典之作。理解了系统 1 和系统 2 的区别之后，看自己和他人的决策行为都多了一层视角。</p>
      <blockquote>阅读不是为了炫耀，而是为了扩展认知的边界。</blockquote>
      <hr>
      <p>下半年计划多读一些设计和产品方面的书，欢迎推荐。</p>
    `,
  },
  {
    id: 4,
    title: 'Git 工作流最佳实践',
    slug: 'git-workflow-best-practices',
    category: 'tech',
    date: '2026-05-05',
    cover: 'https://picsum.photos/seed/gitflow/800/400',
    excerpt: '整理了团队协作中常用的 Git 工作流，包括分支策略、commit 规范与 code review 流程。',
    tags: ['Git', '工具', '协作'],
    content: `
      <p>良好的 Git 工作流能让团队协作事半功倍。</p>
      <h2>分支策略</h2>
      <h3>GitHub Flow</h3>
      <p>最简单的分支模型：一个 main 分支 + 功能分支。适合持续部署的小团队。</p>
      <ul>
        <li>从 main 创建 feature 分支</li>
        <li>开发完成后提交 PR</li>
        <li>Review 通过后合并到 main</li>
        <li>main 分支始终保持可部署状态</li>
      </ul>
      <h3>Git Flow</h3>
      <p>更复杂的分支模型，适合有明确发布周期的项目：</p>
      <ul>
        <li><strong>main</strong> — 生产代码</li>
        <li><strong>develop</strong> — 集成分支</li>
        <li><strong>feature/*</strong> — 功能开发</li>
        <li><strong>release/*</strong> — 发布准备</li>
        <li><strong>hotfix/*</strong> — 紧急修复</li>
      </ul>
      <h2>Commit 规范</h2>
      <pre><code>feat: 添加用户登录功能
fix: 修复分页计数错误
docs: 更新 API 文档
refactor: 重构认证中间件</code></pre>
      <blockquote>好的 commit message 能回答「为什么做这个改动」，而不仅仅是「做了什么」。</blockquote>
    `,
  },
  {
    id: 5,
    title: 'TypeScript 泛型完全指南',
    slug: 'typescript-generics-guide',
    category: 'tech',
    date: '2026-04-28',
    cover: 'https://picsum.photos/seed/typescript/800/400',
    excerpt: '深入理解 TypeScript 泛型——从基础用法到高级模式，让你的类型定义更灵活、更安全。',
    tags: ['TypeScript', '前端', '类型系统'],
    content: `
      <p>泛型是 TypeScript 最强大的特性之一。</p>
      <h2>基础用法</h2>
      <pre><code>function identity&lt;T&gt;(arg: T): T {
  return arg;
}</code></pre>
      <h2>泛型约束</h2>
      <p>使用 <code>extends</code> 关键字限制泛型参数：</p>
      <pre><code>interface Lengthwise { length: number; }
function logLength&lt;T extends Lengthwise&gt;(arg: T): T {
  console.log(arg.length);
  return arg;
}</code></pre>
      <h2>泛型工具类型</h2>
      <ul>
        <li><code>Partial&lt;T&gt;</code> — 所有属性变为可选</li>
        <li><code>Required&lt;T&gt;</code> — 所有属性变为必填</li>
        <li><code>Pick&lt;T, K&gt;</code> — 选取指定属性</li>
        <li><code>Omit&lt;T, K&gt;</code> — 排除指定属性</li>
        <li><code>Record&lt;K, T&gt;</code> — 构造对象类型</li>
      </ul>
      <blockquote>善用泛型可以让你的代码在灵活和类型安全之间找到完美平衡。</blockquote>
    `,
  },
  {
    id: 6,
    title: '搭建个人开发环境：终端、编辑器与插件',
    slug: 'dev-environment-setup',
    category: 'tech',
    date: '2026-04-20',
    cover: 'https://picsum.photos/seed/terminal/800/400',
    excerpt: '分享我的开发环境配置，包括终端美化、VS Code 插件推荐以及效率提升技巧。',
    tags: ['工具', '效率', '开发环境'],
    content: `
      <p>一套趁手的开发环境能极大提升工作效率。</p>
      <h2>终端</h2>
      <p>使用 Windows Terminal + PowerShell 7，搭配 Oh My Posh 做主题美化。</p>
      <h2>VS Code 配置</h2>
      <p>以下是我必备的扩展：</p>
      <ul>
        <li><strong>Prettier</strong> — 代码格式化</li>
        <li><strong>ESLint</strong> — 代码检查</li>
        <li><strong>GitLens</strong> — Git 增强</li>
        <li><strong>GitHub Copilot</strong> — AI 辅助编程</li>
        <li><strong>Error Lens</strong> — 内联显示错误</li>
      </ul>
      <h2>字体</h2>
      <p>推荐使用 JetBrains Mono 或 Cascadia Code，它们都支持连字（ligatures），让代码更具可读性。</p>
      <blockquote>工具不是目的，效率才是。不要花太多时间折腾配置。</blockquote>
    `,
  },
  {
    id: 7,
    title: '周末烘焙手记：从零开始做面包',
    slug: 'weekend-baking-bread',
    category: 'life',
    date: '2026-04-15',
    cover: 'https://picsum.photos/seed/bread/800/400',
    excerpt: '一个程序员的烘焙入门记录。原来做面包和写代码有这么多相似之处。',
    tags: ['烘焙', '生活', '周末'],
    content: `
      <p>写代码和做面包有什么共同点？都需要耐心、精确、以及接受失败的勇气。</p>
      <img src="https://picsum.photos/seed/baking/700/350" alt="面包">
      <h2>第一次尝试</h2>
      <p>跟着网上的教程，我开始了第一次面包制作。结果？一个硬得像砖头的东西。酵母没发酵好，水温太高。</p>
      <h2>第二次改进</h2>
      <p>这次我严格控制了每个变量：水温 35°C、发酵时间 90 分钟、烤箱预热充分。成品好了很多。</p>
      <blockquote>做面包就像 debug——每次失败都在告诉你哪里出了问题，关键是你是否愿意认真分析并修正。</blockquote>
      <h2>心得</h2>
      <p>现在每隔一个周末就会做一次面包。揉面的过程很解压，比盯着 bug 舒服多了。</p>
    `,
  },
  {
    id: 8,
    title: '为什么要写技术博客',
    slug: 'why-tech-blogging',
    category: 'notes',
    date: '2026-04-08',
    cover: 'https://picsum.photos/seed/writing/800/400',
    excerpt: '谈谈写技术博客的意义——不仅是为了分享，更是为了思考和成长。',
    tags: ['写作', '成长', '思考'],
    content: `
      <p>写博客是一种「输出倒逼输入」的学习方式。</p>
      <h2>加深理解</h2>
      <p>当你试图把一个问题讲清楚，你会发现很多自以为理解了的地方其实很模糊。写作迫使你真正吃透一个概念。</p>
      <h2>积累知识库</h2>
      <p>博客是你个人的知识库。遇到类似问题时直接查阅自己的文章，比重新搜索要高效得多。</p>
      <h2>建立连接</h2>
      <p>通过博客可以认识志同道合的人。很多合作机会都是从一篇博客开始的。</p>
      <blockquote>不需要等到成为专家才开始写。记录学习过程本身就有价值。</blockquote>
      <h2>如何开始</h2>
      <ul>
        <li>选一个你最近学到的东西</li>
        <li>用最简单的语言写出来</li>
        <li>加上代码示例</li>
        <li>发布，然后写下一篇</li>
      </ul>
      <p>坚持比完美更重要。</p>
    `,
  },
  {
    id: 9,
    title: '咖啡入门指南：从速溶到手冲',
    slug: 'coffee-brewing-guide',
    category: 'life',
    date: '2026-04-01',
    cover: 'https://picsum.photos/seed/coffee/800/400',
    excerpt: '告别速溶咖啡，走进手冲的世界。一篇给程序员的咖啡入门指南。',
    tags: ['咖啡', '生活', '入门'],
    content: `
      <p>咖啡和编程有一种天然的契合。</p>
      <img src="https://picsum.photos/seed/coffeebeans/700/350" alt="咖啡">
      <h2>必要设备</h2>
      <ul>
        <li><strong>手冲壶</strong> — 控制水流，入门款即可</li>
        <li><strong>滤杯 + 滤纸</strong> — V60 是经典之选</li>
        <li><strong>磨豆机</strong> — 现磨是品质的关键</li>
        <li><strong>厨房秤</strong> — 精确控制粉水比</li>
      </ul>
      <h2>基本参数</h2>
      <ul>
        <li>粉水比：1:15 ~ 1:17</li>
        <li>水温：88°C ~ 93°C</li>
        <li>研磨度：中等偏细</li>
        <li>萃取时间：2分30秒 ~ 3分</li>
      </ul>
      <blockquote>咖啡的世界和编程一样，有无数变量可以调优。但最重要的还是——享受过程。</blockquote>
    `,
  },
  {
    id: 10,
    title: 'VS Code 快捷操作效率提升指南',
    slug: 'vscode-productivity-guide',
    category: 'notes',
    date: '2026-03-25',
    cover: 'https://picsum.photos/seed/vscode/800/400',
    excerpt: '掌握这些 VS Code 快捷键和技巧，让你的编码效率翻倍。',
    tags: ['VS Code', '效率', '工具'],
    content: `
      <p>VS Code 是目前最流行的代码编辑器。但很多人只用了它 20% 的功能。</p>
      <h2>必学快捷键</h2>
      <ul>
        <li><code>Ctrl+P</code> — 快速打开文件</li>
        <li><code>Ctrl+Shift+P</code> — 命令面板</li>
        <li><code>Ctrl+D</code> — 选中下一个相同词</li>
        <li><code>Ctrl+Shift+L</code> — 选中所有相同词</li>
        <li><code>Alt+↑/↓</code> — 移动当前行</li>
        <li><code>Ctrl+/</code> — 切换注释</li>
      </ul>
      <h2>多光标编辑</h2>
      <p>按住 <code>Alt</code> 点击多个位置即可创建多个光标，同时编辑多处文本。</p>
      <h2>代码片段</h2>
      <p>自定义常用的代码模板，减少重复输入。</p>
      <blockquote>每天学一个快捷键，一个月后你的操作速度会让你自己惊讶。</blockquote>
    `,
  },
];

const categoryLabels = { tech: '技术', life: '生活', notes: '笔记' };

// 运行时文章数据 — 初始用本地兜底，API 可用时替换
let blogPosts = [...fallbackPosts];

// ============================
// 🌐 从 API 加载文章数据
// ============================

async function loadPostsFromAPI() {
  if (!USE_API) return false;
  try {
    const res = await fetch(`${API_BASE}/api/posts`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      blogPosts = json.data;
      return true;
    }
    return false;
  } catch {
    console.info('API 不可用，使用本地数据');
    return false;
  }
}

// ============================
// ⌨ 打字机效果
// ============================

const typewriterEl = document.getElementById('typewriter');
const phrases = [
  '写写代码，聊聊技术，分享生活。',
  '在星辰大海中寻找代码的诗意。',
  'Stay hungry, stay foolish.',
  'Every bug is a hidden lesson.',
];
let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;

function typeLoop() {
  const current = phrases[phraseIdx];
  if (isDeleting) {
    charIdx--;
  } else {
    charIdx++;
  }

  typewriterEl.textContent = current.substring(0, charIdx);

  let speed = isDeleting ? 30 : 70;

  if (!isDeleting && charIdx === current.length) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    speed = 500;
  }

  setTimeout(typeLoop, speed);
}

typeLoop();

// ============================
// 🌗 主题切换
// ============================

const themeToggle = document.getElementById('themeToggle');
const storedTheme = localStorage.getItem('theme');
if (storedTheme) {
  document.documentElement.setAttribute('data-theme', storedTheme);
  themeToggle.textContent = storedTheme === 'light' ? '☀️' : '🌙';
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'light' ? '' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next || 'dark');
  themeToggle.textContent = next === 'light' ? '☀️' : '🌙';
});

// ============================
// 📱 移动端菜单
// ============================

const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
navToggle.addEventListener('click', () => nav.classList.toggle('open'));
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && e.target !== navToggle) nav.classList.remove('open');
});

// ============================
// 👀 滚动观察器 — 卡片入场动画
// ============================

let currentFilter = 'all';

function renderCards(filtered) {
  const postGrid = document.getElementById('postGrid');

  if (filtered.length === 0) {
    postGrid.innerHTML =
      '<p style="color:var(--text-muted);text-align:center;padding:var(--space-3xl);">没有找到匹配的文章 ✦</p>';
    return;
  }

  postGrid.innerHTML = filtered
    .map(
      (post, i) => `
    <article class="post-card reveal" data-id="${post.id}" style="transition-delay:${i * 0.06}s">
      <div class="post-card-cover" style="background-image:url('${post.cover}')"></div>
      <div class="post-card-body">
        <div class="post-card-meta">
          <span class="post-card-category">${categoryLabels[post.category] || post.category}</span>
          <span class="post-card-date">${post.date}</span>
        </div>
        <h3 class="post-card-title">
          <a href="#" data-id="${post.id}">${post.title}</a>
        </h3>
        <p class="post-card-excerpt">${post.excerpt}</p>
        <div class="post-card-tags">
          ${post.tags.map((t) => `<span class="tag" data-tag="${t}">#${t}</span>`).join('')}
        </div>
      </div>
    </article>
  `
    )
    .join('');

  // 重新触发滚动观察
  observeCards();
}

const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -30px 0px' };

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

function observeCards() {
  document.querySelectorAll('.post-card.reveal').forEach((card) => observer.observe(card));
}

function renderPosts(filter = 'all', query = '') {
  let filtered = blogPosts;
  if (filter !== 'all') filtered = filtered.filter((p) => p.category === filter);
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }
  currentFilter = filter;
  renderCards(filtered);
}

// 事件委托
const postGrid = document.getElementById('postGrid');
postGrid.addEventListener('click', (e) => {
  const titleLink = e.target.closest('.post-card-title a');
  if (titleLink) {
    e.preventDefault();
    openPostDetail(parseInt(titleLink.dataset.id));
    return;
  }
  const tagEl = e.target.closest('.tag');
  if (tagEl) {
    e.preventDefault();
    filterByTag(tagEl.dataset.tag);
    return;
  }
  const card = e.target.closest('.post-card');
  if (card && !titleLink && !tagEl) {
    openPostDetail(parseInt(card.dataset.id));
  }
});

// ============================
// 🖱 3D 卡片倾斜
// ============================

postGrid.addEventListener('mousemove', (e) => {
  const card = e.target.closest('.post-card');
  if (!card) return;

  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = ((y - centerY) / centerY) * -5;
  const rotateY = ((x - centerX) / centerX) * 5;

  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
});

postGrid.addEventListener('mouseleave', (e) => {
  const card = e.target.closest('.post-card');
  if (card) {
    card.style.transform = '';
  }
});

// ============================
// 📖 文章详情
// ============================

function openPostDetail(id) {
  const post = blogPosts.find((p) => p.id === id);
  if (!post) return;

  let overlay = document.getElementById('postDetailOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'postDetailOverlay';
    overlay.className = 'post-detail-overlay';
    overlay.innerHTML = `
      <div class="post-detail">
        <button class="post-detail-back">← 返回文章列表</button>
        <div class="post-detail-cover"></div>
        <div class="post-detail-header">
          <h1 class="post-detail-title"></h1>
          <div class="post-detail-meta">
            <span class="post-card-category post-detail-category"></span>
            <span class="post-detail-date"></span>
          </div>
        </div>
        <div class="post-detail-body"></div>
        <div class="post-card-tags post-detail-tags" style="margin-top:var(--space-2xl);"></div>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.querySelector('.post-detail-back').addEventListener('click', closePostDetail);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closePostDetail();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closePostDetail();
    });
    overlay.querySelector('.post-detail-tags').addEventListener('click', (e) => {
      const tagEl = e.target.closest('.tag');
      if (tagEl) {
        closePostDetail();
        filterByTag(tagEl.dataset.tag);
      }
    });
  }

  overlay.querySelector('.post-detail-cover').style.backgroundImage = `url('${post.cover}')`;
  overlay.querySelector('.post-detail-title').textContent = post.title;
  overlay.querySelector('.post-detail-category').textContent =
    categoryLabels[post.category] || post.category;
  overlay.querySelector('.post-detail-date').textContent = post.date;
  overlay.querySelector('.post-detail-body').innerHTML = post.content;
  overlay.querySelector('.post-detail-tags').innerHTML = post.tags
    .map((t) => `<span class="tag" data-tag="${t}">#${t}</span>`)
    .join('');

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  overlay.scrollTo(0, 0);
}

function closePostDetail() {
  const overlay = document.getElementById('postDetailOverlay');
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function filterByTag(tag) {
  const filtered = blogPosts.filter((p) => p.tags.includes(tag));
  renderCards(filtered);
  document.getElementById('posts').scrollIntoView({ behavior: 'smooth' });
}

// ============================
// 🏷 标签云
// ============================

function renderTagCloud() {
  const tagCloud = document.getElementById('tagCloud');
  const tagCount = {};
  blogPosts.forEach((p) => p.tags.forEach((t) => (tagCount[t] = (tagCount[t] || 0) + 1)));
  const tags = Object.entries(tagCount).sort((a, b) => b[1] - a[1]);

  tagCloud.innerHTML = tags
    .map(
      ([tag, count]) =>
        `<span class="tag" data-tag="${tag}" style="cursor:pointer;">#${tag} (${count})</span>`
    )
    .join('');

  tagCloud.addEventListener('click', (e) => {
    const tagEl = e.target.closest('.tag');
    if (tagEl) filterByTag(tagEl.dataset.tag);
  });
}

// ============================
// 📊 数字滚动动画
// ============================

function animateStats() {
  document.querySelectorAll('.stat-num').forEach((el) => {
    const target = parseInt(el.dataset.count);
    const duration = 1500;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  });
}

// ============================
// 🔍 搜索
// ============================

const searchToggle = document.getElementById('searchToggle');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

searchToggle.addEventListener('click', () => {
  searchOverlay.classList.add('open');
  searchInput.focus();
});

searchClose.addEventListener('click', () => {
  searchOverlay.classList.remove('open');
  searchInput.value = '';
  searchResults.innerHTML = '';
});

searchOverlay.addEventListener('click', (e) => {
  if (e.target === searchOverlay) {
    searchOverlay.classList.remove('open');
    searchInput.value = '';
    searchResults.innerHTML = '';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && searchOverlay.classList.contains('open')) {
    searchOverlay.classList.remove('open');
    searchInput.value = '';
    searchResults.innerHTML = '';
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    searchOverlay.classList.add('open');
    searchInput.focus();
  }
});

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim();
  if (!query) { searchResults.innerHTML = ''; return; }
  const q = query.toLowerCase();
  const results = blogPosts.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );
  if (results.length === 0) {
    searchResults.innerHTML =
      '<p style="color:var(--text-muted);text-align:center;">未找到相关文章 ✦</p>';
    return;
  }
  searchResults.innerHTML = results
    .map(
      (post) => `
    <article class="post-card" data-id="${post.id}" style="transform:none;">
      <div class="post-card-body">
        <div class="post-card-meta">
          <span class="post-card-category">${categoryLabels[post.category] || post.category}</span>
          <span class="post-card-date">${post.date}</span>
        </div>
        <h3 class="post-card-title"><a href="#" data-id="${post.id}">${post.title}</a></h3>
        <p class="post-card-excerpt">${post.excerpt}</p>
      </div>
    </article>
  `
    )
    .join('');
});

searchResults.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-id]');
  if (link) {
    e.preventDefault();
    const id = parseInt(link.dataset.id);
    searchOverlay.classList.remove('open');
    searchInput.value = '';
    searchResults.innerHTML = '';
    openPostDetail(id);
  }
});

// ============================
// 📂 分类筛选
// ============================

document.querySelector('.category-list').addEventListener('click', (e) => {
  e.preventDefault();
  const link = e.target.closest('a[data-category]');
  if (!link) return;
  document.querySelectorAll('.category-list a').forEach((a) => a.classList.remove('active'));
  link.classList.add('active');
  renderPosts(link.dataset.category);
  document.getElementById('posts').scrollIntoView({ behavior: 'smooth' });
});

// ============================
// 🚀 初始化
// ============================

async function init() {
  document.getElementById('year').textContent = new Date().getFullYear();

  // 尝试从 API 加载数据
  const fromAPI = await loadPostsFromAPI();
  if (fromAPI) {
    console.info(`已从 API 加载 ${blogPosts.length} 篇文章`);
  }

  renderPosts();
  renderTagCloud();

  // 延迟计数动画
  setTimeout(animateStats, 600);

  // 平滑滚动导航高亮
  const sections = document.querySelectorAll('section, #posts');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
    });
    if (!current) document.querySelector('.nav-link[href="#"]').classList.add('active');
  });
}

init();
