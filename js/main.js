/* ================================================================
   main.js — 数学星空 · 华丽的交互逻辑
   ================================================================ */

// ============================
// 🎲 粒子星座系统
// ============================

const particleCanvas = document.getElementById('particleCanvas');
const pCtx = particleCanvas.getContext('2d');

let particles = [];
let mouseX = -1000;
let mouseY = -1000;
const particleCount = 80;

function resizeParticleCanvas() {
  particleCanvas.width = window.innerWidth;
  particleCanvas.height = document.documentElement.scrollHeight;
}

const mathSymbols = ['π', '∑', '∞', '∆', '∫', '√', 'θ', 'λ', 'α', 'β', '≈', '±', '×', '÷', '∴'];

function createParticles() {
  particles = [];
  for (let i = 0; i < particleCount; i++) {
    const isSymbol = Math.random() < 0.15;
    particles.push({
      x: Math.random() * particleCanvas.width,
      y: Math.random() * particleCanvas.height,
      r: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      opacity: Math.random() * 0.6 + 0.15,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
      isSymbol: isSymbol,
      symbol: isSymbol ? mathSymbols[Math.floor(Math.random() * mathSymbols.length)] : null,
    });
  }
}

function drawParticles() {
  pCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const lineColor = isLight ? '124, 92, 252' : '180, 160, 255';
  const dotColor = isLight ? '99, 102, 241' : '199, 185, 255';

  particles.forEach((p, i) => {
    // 更新位置
    p.x += p.vx;
    p.y += p.vy;
    p.pulse += p.pulseSpeed;

    // 边界回弹
    if (p.x < 0 || p.x > particleCanvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > particleCanvas.height) p.vy *= -1;

    // 鼠标吸引
    const dxm = p.x - mouseX;
    const dym = p.y - mouseY;
    const distM = Math.sqrt(dxm * dxm + dym * dym);
    if (distM < 200 && distM > 0) {
      const force = 0.02 * (1 - distM / 200);
      p.vx += (dxm / distM) * force;
      p.vy += (dym / distM) * force;
      // 速度阻尼
      p.vx *= 0.995;
      p.vy *= 0.995;
    }

    const currentOpacity = p.opacity + Math.sin(p.pulse) * 0.15;

    // 连线
    for (let j = i + 1; j < particles.length; j++) {
      const dx = p.x - particles[j].x;
      const dy = p.y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 140) {
        pCtx.beginPath();
        pCtx.moveTo(p.x, p.y);
        pCtx.lineTo(particles[j].x, particles[j].y);
        const lineAlpha = 0.07 * (1 - dist / 140);
        pCtx.strokeStyle = `rgba(${lineColor}, ${lineAlpha})`;
        pCtx.lineWidth = 0.6;
        pCtx.stroke();
      }
    }

    // 绘制粒子
    pCtx.beginPath();
    if (p.isSymbol && p.r > 1.2) {
      // 数学符号粒子 — 更大更亮
      pCtx.arc(p.x, p.y, p.r + 4, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(${dotColor}, ${currentOpacity * 0.3})`;
      pCtx.fill();
      pCtx.font = `${p.r * 8}px "Segoe UI", sans-serif`;
      pCtx.fillStyle = `rgba(${dotColor}, ${currentOpacity + 0.15})`;
      pCtx.textAlign = 'center';
      pCtx.textBaseline = 'middle';
      pCtx.fillText(p.symbol, p.x, p.y);
    } else {
      // 普通光点
      pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      const gradient = pCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2);
      gradient.addColorStop(0, `rgba(${dotColor}, ${currentOpacity})`);
      gradient.addColorStop(1, `rgba(${dotColor}, 0)`);
      pCtx.fillStyle = gradient;
      pCtx.fill();
      // 光晕
      pCtx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(${dotColor}, ${currentOpacity * 0.2})`;
      pCtx.fill();
    }
  });

  requestAnimationFrame(() => {
    resizeParticleCanvas();
    drawParticles();
  });
}

resizeParticleCanvas();
createParticles();
drawParticles();

window.addEventListener('resize', () => {
  resizeParticleCanvas();
  createParticles();
});

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY + window.scrollY;
});

// ============================
// 🌠 流星效果
// ============================

const starCanvas = document.getElementById('shootingStarCanvas');
const sCtx = starCanvas.getContext('2d');

function resizeStarCanvas() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = document.documentElement.scrollHeight;
}

let shootingStars = [];

function spawnShootingStar() {
  shootingStars.push({
    x: Math.random() * starCanvas.width * 0.8,
    y: Math.random() * starCanvas.height * 0.3,
    len: Math.random() * 100 + 60,
    speed: Math.random() * 8 + 6,
    opacity: Math.random() * 0.5 + 0.3,
    angle: Math.PI / 6 + (Math.random() - 0.5) * 0.3,
    life: 0,
    maxLife: Math.random() * 40 + 30,
    width: Math.random() * 1.5 + 0.8,
  });
}

function drawShootingStars() {
  sCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);

  shootingStars = shootingStars.filter(s => s.life < s.maxLife);

  shootingStars.forEach(s => {
    s.life++;
    const progress = s.life / s.maxLife;
    s.x += Math.cos(s.angle) * s.speed;
    s.y += Math.sin(s.angle) * s.speed;

    const alpha = progress < 0.2
      ? progress / 0.2
      : 1 - (progress - 0.2) / 0.8;

    const endX = s.x - Math.cos(s.angle) * s.len;
    const endY = s.y - Math.sin(s.angle) * s.len;

    const gradient = sCtx.createLinearGradient(s.x, s.y, endX, endY);
    gradient.addColorStop(0, `rgba(200, 180, 255, ${alpha * s.opacity})`);
    gradient.addColorStop(1, `rgba(200, 180, 255, 0)`);

    sCtx.beginPath();
    sCtx.moveTo(s.x, s.y);
    sCtx.lineTo(endX, endY);
    sCtx.strokeStyle = gradient;
    sCtx.lineWidth = s.width;
    sCtx.lineCap = 'round';
    sCtx.stroke();

    // 头部亮点
    sCtx.beginPath();
    sCtx.arc(s.x, s.y, s.width * 2, 0, Math.PI * 2);
    sCtx.fillStyle = `rgba(255, 255, 255, ${alpha * s.opacity * 1.2})`;
    sCtx.fill();
  });

  requestAnimationFrame(() => {
    resizeStarCanvas();
    drawShootingStars();
  });
}

resizeStarCanvas();
drawShootingStars();

// 随机生成流星
setInterval(() => {
  if (Math.random() < 0.25) spawnShootingStar();
}, 2000);

// 初始生成几颗
for (let i = 0; i < 3; i++) {
  setTimeout(() => spawnShootingStar(), i * 800);
}

// ============================
// 🖱 鼠标光晕
// ============================

const cursorGlow = document.getElementById('cursorGlow');
let glowTimeout;

document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
  cursorGlow.classList.add('visible');
  clearTimeout(glowTimeout);
  glowTimeout = setTimeout(() => cursorGlow.classList.remove('visible'), 2000);
});

// ============================
// ⚙ 数据加载配置
// ============================

const API_BASE = '';
const USE_API = !window.location.protocol.startsWith('file');

// ============================
// 📝 博客数据 — 数学老师孙飞扬
// ============================

const fallbackPosts = [
  {
    id: 1,
    title: '函数教学心得：如何让学生爱上抛物线',
    slug: 'teaching-parabola',
    category: 'teaching',
    date: '2026-05-28',
    cover: 'https://picsum.photos/seed/parabola/800/400',
    excerpt: '在王庆坨中学教了这么多年，发现把抛物线和生活中的投篮、喷泉联系起来，学生们的眼睛真的会发光。',
    tags: ['教学心得', '函数', '课堂技巧'],
    content: `
      <p>来王庆坨中学教书的这几年，函数一直是我最喜欢教的章节，尤其是<strong>二次函数与抛物线</strong>。</p>
      <h2>为什么要教好抛物线？</h2>
      <p>二次函数是高中数学的核心内容。它不仅是高考必考，更是连接代数与几何的重要桥梁。但很多学生对它望而生畏。</p>
      <img src="https://picsum.photos/seed/mathclass/700/350" alt="数学课堂">
      <h2>把投篮带进教室</h2>
      <p>有一次上课，我问学生："你们喜欢打篮球吗？"全班都来劲了。我说："其实你投出去的每一个球，走的都是抛物线。"</p>
      <p>然后在黑板上画了坐标系，让他们思考：如果篮筐在 (3, 0)，球从 (0, 2) 出手——那么这条抛物线应该怎么求？</p>
      <blockquote>数学课堂最需要的，就是把抽象的公式和学生的生活连接起来。一旦连接建立，他们就再也不会觉得数学是"没用"的了。</blockquote>
      <h2>王庆坨中学的实践</h2>
      <p>我们学校虽然不在天津市中心，但孩子们的求知欲一点不差。我还带他们在操场上用水枪画抛物线——看着水花在空中划出弧线，他们都兴奋地喊："老师！真的是抛物线！"</p>
      <p>那一刻，我觉得当一个数学老师，值了。</p>
      <hr>
      <p>下篇准备写写<strong>三角函数</strong>的教学方法，敬请期待！</p>
    `,
  },
  {
    id: 2,
    title: '黄金分割：自然界最美的数学密码',
    slug: 'golden-ratio-beauty',
    category: 'math',
    date: '2026-05-22',
    cover: 'https://picsum.photos/seed/golden/800/400',
    excerpt: '从向日葵的种子排列到帕特农神庙，黄金分割 φ = 1.618... 藏在大自然的每一个角落。',
    tags: ['数学之美', '黄金分割', '趣味数学'],
    content: `
      <p>数学最迷人的地方在于——它不只是人类发明的工具，更像是我们<b>发现</b>的宇宙规律。黄金分割 φ 就是最好的例子。</p>
      <h2>什么是黄金分割？</h2>
      <p>将一条线段分成两段，使得全长与较长段之比等于较长段与较短段之比。这个比值约为 <code>1.6180339887...</code>，用希腊字母 φ 表示。</p>
      <pre><code>φ = (1 + √5) / 2 ≈ 1.618</code></pre>
      <img src="https://picsum.photos/seed/sunflower/700/350" alt="向日葵的斐波那契螺旋">
      <h2>斐波那契数列的奇迹</h2>
      <p>斐波那契数列：1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89...</p>
      <p>有趣的是：<strong>相邻两项的比值会越来越接近黄金分割！</strong></p>
      <ul>
        <li>3/2 = 1.5</li>
        <li>5/3 ≈ 1.667</li>
        <li>8/5 = 1.6</li>
        <li>13/8 = 1.625</li>
        <li>89/55 ≈ 1.61818...</li>
      </ul>
      <blockquote>大自然用最简单的规则，创造了最精妙的比例。这让我每次讲数列的时候都充满敬畏。</blockquote>
      <h2>课堂小实验</h2>
      <p>我让学生们量自己的身高和肚脐到脚底的距离，算出比值——大多数人都接近 1.6。看到结果时，全班都"哇"了。这就是数学的魅力。</p>
    `,
  },
  {
    id: 3,
    title: '天津武清生活记：从早点摊到运河边',
    slug: 'wuqing-life-diary',
    category: 'life',
    date: '2026-05-18',
    cover: 'https://picsum.photos/seed/wuqing/800/400',
    excerpt: '作为一个土生土长的天津武清人，想跟你聊聊这片土地上最真实的烟火气。',
    tags: ['天津', '武清', '生活'],
    content: `
      <p>我是一个<b>天津武清人</b>，从小在运河边长大。这份对家乡的感情，和数学一样深。</p>
      <h2>武清的早晨</h2>
      <p>武清的早晨从一碗<b>锅巴菜</b>开始。楼下的早点铺，老板老张每天四点半起来熬卤。锅巴菜配一个烧饼，五块钱，吃完了骑电动车去王庆坨中学上课——这就是我的日常。</p>
      <img src="https://picsum.photos/seed/tianjin/700/350" alt="天津武清">
      <h2>王庆坨镇的故事</h2>
      <p>王庆坨是武清的一个镇，离天津市中心大概40分钟车程。这里的节奏比市区慢很多，但人情味浓。走在街上，三步一个熟人，五步一个学生家长。有时候买菜都能碰上学生，他们会喊一声"孙老师好"——那种感觉，暖洋洋的。</p>
      <blockquote>天津人的快乐很简单：煎饼果子多加个蛋，运河边上晒晒太阳，听一段相声能笑一整天。</blockquote>
      <h2>周末时光</h2>
      <p>周末我喜欢沿着运河散步，或者去佛罗伦萨小镇逛逛。有时候一个人坐在河边，看着运河水悠悠地流，想一些数学题，或者什么都不想——这就是我作为<b>单身青年</b>最简单也最自在的日子。</p>
      <p>当然，如果哪天能遇到一个愿意一起逛运河的人，那就更好啦。😄</p>
    `,
  },
  {
    id: 4,
    title: '概率论与生活：为什么你总是排在最慢的队伍',
    slug: 'probability-slowest-queue',
    category: 'math',
    date: '2026-05-12',
    cover: 'https://picsum.photos/seed/probability/800/400',
    excerpt: '用数学解释生活中的"倒霉定律"——不是运气差，是概率在跟你开玩笑。',
    tags: ['概率论', '趣味数学', '生活数学'],
    content: `
      <p>你有没有这样一种感觉：每次在超市排队结账，你选的那条队伍总是最慢的？作为一个数学老师，我可以告诉你——这不是玄学，是<b>概率</b>。</p>
      <h2>排队问题的数学本质</h2>
      <p>假设有 N 条队伍，每条队伍结账时间是独立同分布的随机变量。那么：</p>
      <ul>
        <li>你选中最快队伍的概率 = 1/N</li>
        <li>你选不中最快队伍的概率 = 1 - 1/N</li>
        <li>如果有 5 条队伍，你有 <strong>80%</strong> 的概率选不到最快的！</li>
      </ul>
      <h2>幸存者偏差</h2>
      <p>更重要的一点：当你是队伍中最慢的那个时，你会<b>格外在意</b>。而当你顺利快速结账时，你根本不会想起这件事。这就叫"选择性记忆"。</p>
      <blockquote>理解了概率，你会发现很多"倒霉"其实都是被我们的大脑放大了。</blockquote>
      <h2>课堂上的博弈实验</h2>
      <p>我经常在概率课上带学生玩一个小游戏：让大家猜硬币正反。连续猜对三次的同学会觉得自己有"天赋"，而实际上这纯粹是概率的随机波动。</p>
      <p>数学的意义之一，就是教会我们<b>理性地看待世界</b>——包括自己的"好运"和"倒霉"。</p>
    `,
  },
  {
    id: 5,
    title: '高中数学备课札记：如何让课堂不再枯燥',
    slug: 'lesson-prep-notes',
    category: 'teaching',
    date: '2026-05-08',
    cover: 'https://picsum.photos/seed/classroom/800/400',
    excerpt: '分享我在王庆坨中学的备课心得——数学课堂可以很有趣，关键在于怎么讲。',
    tags: ['教学心得', '备课', '教育'],
    content: `
      <p>教学是一门艺术，尤其当你面对的是正值青春期的<b>高中生</b>时。</p>
      <h2>第一原则：故事先行</h2>
      <p>我从不直接给公式。讲三角函数之前，我会先讲古人如何用日影测量地球周长——<b>埃拉托色尼</b>在公元前240年就做到了。学生们一听故事就来劲了，然后再引出正切的概念，效果完全不同。</p>
      <img src="https://picsum.photos/seed/teaching/700/350" alt="备课笔记">
      <h2>第二原则：可视化</h2>
      <p>现在的孩子是视觉一代。我花了很长时间学会了用 GeoGebra 做动态几何演示。比如讲导数时，一条切线沿着曲线滑动，学生能直观地看到斜率的变化。</p>
      <h2>第三原则：不怕犯错</h2>
      <p>我经常在课堂上故意算错一步，然后让学生来找茬。找到的学生会有一种"赢了老师"的成就感——实际上这是我最希望看到的：<b>他们开始主动思考了</b>。</p>
      <blockquote>一个好的老师不是告诉学生答案，而是点燃他们寻找答案的欲望。</blockquote>
      <h2>王庆坨的孩子们</h2>
      <p>武清不是市中心，我们的资源比不上市区名校，但孩子们的潜力是一样的。我能做的就是让每一节课都比上一节更精彩一点。看到他们从"数学好难"变成"数学还挺有意思"，就是最大的欣慰。</p>
    `,
  },
  {
    id: 6,
    title: '宇宙的数学语言：从开普勒到爱因斯坦',
    slug: 'math-language-of-universe',
    category: 'math',
    date: '2026-04-30',
    cover: 'https://picsum.photos/seed/universe/800/400',
    excerpt: '为什么说数学是宇宙的语言？从行星运动到相对论，每一次物理革命都是数学的胜利。',
    tags: ['数学之美', '物理', '科学史'],
    content: `
      <p>伽利略说过："<b>数学是上帝书写宇宙的语言</b>。"作为一个数学老师，这句话每次读到都让我起鸡皮疙瘩。</p>
      <h2>开普勒的行星运动定律</h2>
      <p>1609年，开普勒在分析第谷·布拉赫的观测数据时发现：行星绕太阳运行的轨道是<b>椭圆</b>，太阳在其中一个焦点上。这是数学揭示宇宙规律的经典案例。</p>
      <pre><code>r = a(1 - e²) / (1 + e·cosθ)</code></pre>
      <p>这个简洁的极坐标方程，描述的却是浩瀚星空中每一颗行星的轨迹。</p>
      <img src="https://picsum.photos/seed/space/700/350" alt="星空">
      <h2>牛顿的万有引力</h2>
      <p>牛顿用微积分证明了——开普勒三大定律可以从万有引力定律中推导出来：</p>
      <pre><code>F = G·M·m / r²</code></pre>
      <blockquote>从高中物理到天体力学，本质上都是数学。理解了数学，就理解了宇宙运行的底层逻辑。</blockquote>
      <h2>我想传递给学生的是什么</h2>
      <p>不只是解题技巧。而是让他们知道：数学不是考试的工具，而是<b>理解这个世界</b>的工具。当你仰望星空的时候，数学让那些光点不再是随机排列，而是一个有规律、有美感、可以用公式描述的宏大系统。</p>
    `,
  },
  {
    id: 7,
    title: '武清运河骑行记：一个人的40公里',
    slug: 'wuqing-canal-cycling',
    category: 'life',
    date: '2026-04-22',
    cover: 'https://picsum.photos/seed/cycling/800/400',
    excerpt: '周末沿着京杭大运河武清段骑行，从王庆坨出发，一路向北。一个人的旅途，反而能想清楚很多事情。',
    tags: ['骑行', '武清', '周末'],
    content: `
      <p>作为<b>单身</b>青年最大的自由就是——周末想去哪就去哪。上周六天气好，骑上我的自行车就出发了。</p>
      <h2>路线</h2>
      <p>从<b>王庆坨中学</b>出发，沿着运河往北，经过大孟庄、河西务，一直到武清城区，往返差不多40公里。运河两岸种满了柳树，这个季节正是绿得最好看的时候。</p>
      <img src="https://picsum.photos/seed/canal/700/350" alt="京杭大运河">
      <h2>运河边的数学</h2>
      <p>骑到一半，我停下来喝水，看着运河里的水闸，突然想到一个流体力学的问题——水通过闸门的流量怎么计算？然后在手机备忘录里算了起来。这可能就是<b>职业病</b>吧，到哪都能联想到数学。😅</p>
      <blockquote>一个人的旅程，想停就停，想走就走。单身有单身的自在。</blockquote>
      <h2>天津武清的美</h2>
      <p>很多人只知道天津的市区——五大道、意式风情区、天津之眼。但武清有自己的味道：运河是千年的大动脉，两岸的农田、村庄、老街，才是天津最朴实的底色。</p>
      <p>欢迎大家来武清走走。如果你来了，我可以当导游——包一顿正宗的武清早点！</p>
    `,
  },
  {
    id: 8,
    title: '为什么数学总是从公理开始？',
    slug: 'why-axioms-first',
    category: 'teaching',
    date: '2026-04-15',
    cover: 'https://picsum.photos/seed/axiom/800/400',
    excerpt: '从欧几里得到现代数学，公理化思想是数学最核心的思维方式。谈谈如何让学生理解这一点。',
    tags: ['教学心得', '数学基础', '逻辑'],
    content: `
      <p>有学生问我："孙老师，为什么学数学总要记那么多定义和公理？"这个问题太好了，值得写一篇文章来回答。</p>
      <h2>欧几里得的遗产</h2>
      <p>两千多年前，欧几里得写了一本叫《几何原本》的书。他从五条简单的公理出发，推导出了整个几何学大厦。这种思维方式在今天看来依然震撼。</p>
      <img src="https://picsum.photos/seed/geometry/700/350" alt="几何">
      <h2>公理化思想的意义</h2>
      <p>公理就像游戏的规则。玩象棋之前，你得先知道"马走日，象走田"。同理，做数学之前，你得先确认"在什么前提下讨论问题"。</p>
      <ul>
        <li><strong>定义</strong>：什么是函数？什么是极限？</li>
        <li><strong>公理</strong>：两点确定一条直线</li>
        <li><strong>定理</strong>：由公理推导出的结论</li>
        <li><strong>证明</strong>：从公理到定理的逻辑路径</li>
      </ul>
      <blockquote>公理化思想教会我们的，不只是数学——而是一种严谨的思维方式：在讨论任何事情之前，先问"我们的前提是什么？"</blockquote>
      <h2>课堂实践</h2>
      <p>我会在第一节课做一个游戏：让学生在没有规则的情况下一群人踢球。一片混乱之后，我再引入"规则"的概念——这就是公理的意义。体验过混乱，才会珍惜秩序。</p>
    `,
  },
  {
    id: 9,
    title: '天津人的幽默：数学相声两门抱',
    slug: 'tianjin-humor-math',
    category: 'life',
    date: '2026-04-08',
    cover: 'https://picsum.photos/seed/comedy/800/400',
    excerpt: '作为一个天津人，不会说相声至少也要会听。聊聊天津人的幽默基因和我的数学课堂。',
    tags: ['天津', '相声', '幽默'],
    content: `
      <p>天津有个称号叫"<b>哏都</b>"。作为一个土生土长的天津人，幽默几乎是刻在骨子里的——连上数学课我都忍不住抖包袱。</p>
      <h2>天津幽默基因</h2>
      <p>天津人的幽默和别处不一样。它是一种<b>市井的、自嘲的、带着煎饼果子味</b>的幽默。从相声园子到街头巷尾，天津人说话自带捧哏。</p>
      <img src="https://picsum.photos/seed/tianjinstreet/700/350" alt="天津街头">
      <h2>数学课堂上的段子</h2>
      <p>讲极限概念的时候，我会说："有同学问 0.999... 是不是等于 1？这个问题就好比问——你追一个永远比你快一点的人，追到天荒地老，最后其实你们之间没距离了。这叫什么？这叫'咫尺天涯，数学版'。"</p>
      <p>讲完学生们笑了一阵，但我发现那个问题他们再也没有搞错过。</p>
      <blockquote>幽默是最好的教学工具。笑了，就记住了。</blockquote>
      <h2>不只是搞笑</h2>
      <p>天津人的幽默其实是一种生活态度——<b>再难的日子，也能找到乐子</b>。作为老师，我希望把这种态度传递给学生：数学可能很难，但别怕，笑一笑，换个角度，也许就通了。</p>
    `,
  },
  {
    id: 10,
    title: '一个数学老师的单身日常',
    slug: 'single-math-teacher-life',
    category: 'life',
    date: '2026-04-01',
    cover: 'https://picsum.photos/seed/teacherlife/800/400',
    excerpt: '30岁、单身、数学老师——这三个标签放在一起，总有讲不完的趣事。',
    tags: ['单身', '生活', '教师日常'],
    content: `
      <p>是的，我是一个<b>数学老师</b>，而且<b>单身</b>。每次过年回家，这个话题都要被亲戚们讨论好几轮。</p>
      <h2>为什么单身？</h2>
      <p>首先，不是我选择单身，是缘分还没到。其次，在王庆坨教书的生活其实很充实——每天跟数学题和学生们在一起，时间不知不觉就过去了。</p>
      <img src="https://picsum.photos/seed/desk/700/350" alt="办公桌">
      <h2>一个数学老师的日常</h2>
      <ul>
        <li><strong>5:30</strong> 起床，泡一杯茶，看半小时数学科普</li>
        <li><strong>6:30</strong> 骑车去学校，路上想今天要讲的例题</li>
        <li><strong>7:30-17:00</strong> 上课、备课、批改作业、和学生谈心</li>
        <li><strong>18:00</strong> 晚饭后在运河边散步</li>
        <li><strong>20:00</strong> 看书、写博客、偶尔追剧</li>
        <li><strong>22:30</strong> 睡觉（老师不配有夜生活 😂）</li>
      </ul>
      <blockquote>单身最大的好处是自由——想备什么课备什么课，想写什么文写什么文。但说实话，如果有人能一起在运河边散步，也挺好的。</blockquote>
      <h2>关于未来</h2>
      <p>我不着急。我相信数学的<b>大数定律</b>——只要样本够大，好事总会发生。在那之前，就好好享受一个人的生活，把每一堂课上好，把每一个学生教好。</p>
      <p>毕竟，数学已经够浪漫了——π 有无限不循环的小数，就像人生有无限的可能。</p>
    `,
  },
  {
    id: 11,
    title: '高中数学解题思维：从"套公式"到"找思路"',
    slug: 'problem-solving-mindset',
    category: 'teaching',
    date: '2026-03-25',
    cover: 'https://picsum.photos/seed/problems/800/400',
    excerpt: '很多学生学数学的方法是背公式和刷题。但真正的数学思维，是学会"如何想到"。',
    tags: ['教学心得', '解题', '学习方法'],
    content: `
      <p>教了这么多年数学，发现学生们最大的误区就是——<b>把数学当记忆学科来学</b>。</p>
      <h2>"套公式"的陷阱</h2>
      <p>每次考试后的分析课，总有很多学生说："老师，这题我会，就是公式记错了。"但事实是——<b>真正的数学思维不是回忆公式，而是推导出需要的方法</b>。</p>
      <h2>波利亚的解题四步法</h2>
      <p>我特别喜欢数学家波利亚的《怎样解题》：</p>
      <ol>
        <li><strong>理解题目</strong>：未知数是什么？已知条件是什么？</li>
        <li><strong>拟定方案</strong>：见过类似的题吗？能转化成已知问题吗？</li>
        <li><strong>执行方案</strong>：一步一步严格推导</li>
        <li><strong>回顾反思</strong>：检验结果合理吗？有更优解法吗？</li>
      </ol>
      <blockquote>差生看到题就想"这考哪个公式"，好学生看到题就想"这问题本质上是什么"。</blockquote>
      <h2>课堂训练</h2>
      <p>我每周会留一道"无标准答案"的开放题。不是那种套公式就能算出来的，而是需要<b>创造性思维</b>的。刚开始学生们很痛苦，但慢慢地，他们发现数学原来也可以"发明"解法，而不只是"记住"解法。</p>
      <p>看到他们慢慢学会思考，比看到他们考高分更让我高兴。</p>
    `,
  },
  {
    id: 12,
    title: '数学之美：分形几何的无限世界',
    slug: 'fractal-geometry',
    category: 'math',
    date: '2026-03-18',
    cover: 'https://picsum.photos/seed/fractal/800/400',
    excerpt: '科赫雪花、曼德勃罗集——探索分形几何中无限的细节和自相似的奇迹。',
    tags: ['数学之美', '分形', '几何'],
    content: `
      <p>如果说数学中有哪个领域最能让人直观地感受到"美"，那一定是<b>分形几何</b>。</p>
      <h2>科赫雪花</h2>
      <p>从一个等边三角形开始，每条边分成三段，中间段向外凸起形成一个新的小三角形。重复这个过程无限次——你就得到了科赫雪花。</p>
      <p>神奇的是：<b>它的面积有限，但周长无限</b>。这是一个有界的图形，却有着无穷的边界！</p>
      <img src="https://picsum.photos/seed/snowflake/700/350" alt="科赫雪花">
      <h2>曼德勃罗集</h2>
      <p>1980年，数学家曼德勃罗用计算机画出了一个简单的迭代公式的图形：</p>
      <pre><code>z₀ = 0
      zₙ₊₁ = zₙ² + c</code></pre>
      <p>结果是一个有着无穷细节的图案——你放大任何一部分，都会看到新的结构。它被称为"上帝的指纹"。</p>
      <blockquote>分形告诉我们：极致的复杂，可以来自极致的简单。只需要一个简单的规则和反复迭代。</blockquote>
      <h2>分形在自然界</h2>
      <p>海岸线、雪花、闪电的路径、树木的分枝、人类的血管网络——大自然到处是分形。数学再一次证明了自己是宇宙的语言。</p>
    `,
  },
];

const categoryLabels = { teaching: '教学心得', math: '数学之美', life: '津门生活' };

let blogPosts = [...fallbackPosts];

// ============================
// 🌐 API 加载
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
  '一名在天津武清教书的数学老师。',
  '在公式与数字中，寻找生活的诗意。',
  '每个学生都是一道独特的方程，值得用心去解。',
  '数学不止是解题，更是理解世界的方式。',
  '王庆坨中学 — 这里有一群最可爱的学生。',
  'π = 3.14159... 不循环，就像人生，充满无限可能。',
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
    speed = 2500;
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

  const rotateX = ((y - centerY) / centerY) * -6;
  const rotateY = ((x - centerX) / centerX) * 6;

  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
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
    const duration = 1800;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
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

  const fromAPI = await loadPostsFromAPI();
  if (fromAPI) {
    console.info(`已从 API 加载 ${blogPosts.length} 篇文章`);
  }

  renderPosts();
  renderTagCloud();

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
