/* 首页 */
import { api } from '../api/index.js';
import { siteConfig } from '../config.js';
import { $, $$, esc, icon, copyText } from '../core/dom.js';
import { formatAmount, formatMoney } from '../core/format.js';
import { initTilt, reveal, finePointer, reduceMotion } from '../core/motion.js';

export function initHome() {
  initHeroParallax();
  initHeroTilt();
  initLoops();
  initCoupon();
  initFaq();
  initWorkflow();
  loadProducts();
}

/* 常见问题：同一时间只展开一条 */
function initFaq() {
  const list = $('#faqList');
  if (!list) return;
  list.addEventListener('click', (event) => {
    const button = event.target.closest('.faq-q');
    if (!button) return;
    const item = button.closest('.faq-item');
    const willOpen = !item.classList.contains('is-open');
    $$('.faq-item.is-open', list).forEach((open) => {
      open.classList.remove('is-open');
      $('.faq-q', open).setAttribute('aria-expanded', 'false');
    });
    item.classList.toggle('is-open', willOpen);
    button.setAttribute('aria-expanded', String(willOpen));
  });
}

/* 首屏：舞台随滚动下移并略微放大，文案同时淡出 */
function initHeroParallax() {
  const hero = $('#hero');
  const stage = $('.hero-stage');
  const copy = $('.hero-copy');
  if (!hero || !stage || !copy || reduceMotion.matches) return;

  let frame = 0;
  function render() {
    frame = 0;
    const p = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.85)));
    stage.style.transform = `translate3d(0, ${(p * 60).toFixed(2)}px, 0) scale(${(1 + p * 0.05).toFixed(4)})`;
    copy.style.opacity = Math.max(0, 1 - p * 1.8).toFixed(3);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  render();
}

/* 首屏卡片随鼠标倾斜 */
function initHeroTilt() {
  initTilt($('#heroCardStack'), { area: $('.hero-stage'), max: 9 });
}

/* 跑马灯与评价墙：把内容复制一份接在后面，轨道滚动到一半时正好接上 */
function initLoops() {
  function loop(track, groupSelector) {
    const group = track.querySelector(groupSelector);
    if (!group) return false;
    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.append(clone);
    track.classList.add('is-looping');
    return true;
  }

  if (reduceMotion.matches) return;

  $$('[data-marquee] .marquee-track').forEach((track) => loop(track, '.marquee-group'));

  const wall = $('#voicesWall');
  if (!wall) return;
  const looped = $$('.voices-col', wall).map((column) => loop(column, '.voices-group'));
  if (looped.some(Boolean)) wall.classList.add('has-loop');
}

/* 优惠码：文字来自配置，点击复制 */
function initCoupon() {
  const code = $('#couponCode');
  const note = $('#couponNote');
  const button = $('#copyCoupon');
  const status = $('#copyStatus');
  if (!code || !note || !button || !status) return;

  code.textContent = siteConfig.promo.code;
  note.textContent = `${siteConfig.promo.label}，下单时填写`;

  let timer = 0;
  button.addEventListener('click', async () => {
    status.textContent = (await copyText(siteConfig.promo.code)) ? '已复制' : siteConfig.promo.code;
    clearTimeout(timer);
    timer = setTimeout(() => {
      status.textContent = '';
    }, 2400);
  });
}

/* 开通流程：左侧步骤导航跟随滚动高亮；示意图随鼠标倾斜 */
function initWorkflow() {
  const nav = $('#workflowNav');
  if (!nav) return;

  if ('IntersectionObserver' in window) {
    const links = $$('a', nav);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const href = `#${entry.target.id}`;
        links.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === href));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    $$('.step-card').forEach((card) => spy.observe(card));
  }

  if (finePointer.matches && !reduceMotion.matches) {
    $$('.step-card .mock').forEach((mock) => initTilt(mock, { max: 5 }));
  }
}

/* 套餐数据来自接口：同时驱动首屏的套餐切换和套餐卡片 */
async function loadProducts() {
  const grid = $('#pricingGrid');
  const picker = $('#planPicker');
  try {
    const list = await api.getProducts();
    if (grid) renderPricing(grid, list);
    if (picker) renderPicker(picker, list);
  } catch (error) {
    if (picker) picker.hidden = true;
    if (!grid) return;
    grid.innerHTML = `
      <div class="load-error" role="alert">
        <p>套餐加载失败：${esc(error.message)}</p>
        <button class="button button-outline button-md" type="button" data-retry>重新加载</button>
      </div>`;
    $('[data-retry]', grid).addEventListener('click', () => {
      grid.innerHTML = grid.dataset.skeleton || '';
      loadProducts();
    });
  }
}

function buyLink(product) {
  const promo = siteConfig.promo.code;
  return `checkout.html?sku=${encodeURIComponent(product.sku)}${promo ? `&coupon=${encodeURIComponent(promo)}` : ''}`;
}

function renderPricing(grid, list) {
  if (!grid.dataset.skeleton) grid.dataset.skeleton = grid.innerHTML;
  grid.removeAttribute('aria-busy');
  grid.innerHTML = list.map((product, index) => `
    <div class="price-card reveal ${product.featured ? 'is-featured' : ''}" style="--d:${(index * 0.08).toFixed(2)}s">
      <article class="price-card-inner">
        ${product.badge ? `<span class="badge">${esc(product.badge)}</span>` : ''}
        <p class="price-card-top">${icon('spark')}<span>${esc(product.category)}</span></p>
        <h3>${esc(product.name)}</h3>
        <p class="price-card-summary">${esc(product.summary)}</p>
        <p class="price"><span class="currency">¥</span><strong>${formatAmount(product.priceCents)}</strong><span class="period">/ ${esc(product.period)}</span></p>
        <p class="price-note">官方 ${esc(product.officialPrice)}</p>
        ${product.inStock
          ? `<a class="button" href="${buyLink(product)}">立即充值</a>`
          : '<span class="button is-disabled" aria-disabled="true">暂时缺货</span>'}
        <ul class="check-list">
          ${(product.notices || []).map((notice) => `<li>${icon('check')}<span>${esc(notice)}</span></li>`).join('')}
        </ul>
      </article>
    </div>`).join('');

  reveal($$('.reveal', grid));

  if (finePointer.matches && !reduceMotion.matches) {
    $$('.price-card-inner', grid).forEach((card) => initTilt(card, { max: 3 }));
  }
}

function renderPicker(picker, list) {
  const stage = $('.hero-stage');
  const stack = $('#heroCardStack');
  const label = $('#planLabel');
  const link = $('#planLink');

  picker.innerHTML = list.map((product) => `
    <button class="plan-pill" type="button" data-sku="${esc(product.sku)}" aria-pressed="false">
      ${esc(product.shortName || product.name)}
    </button>`).join('');

  let timer = 0;
  function select(product) {
    $$('[data-sku]', picker).forEach((pill) => {
      pill.setAttribute('aria-pressed', String(pill.dataset.sku === product.sku));
    });

    /* 主题色是注册过的自定义属性，改值时会平滑过渡 */
    Object.entries(product.accent || {}).forEach(([key, value]) => {
      stage.style.setProperty(`--card-${key}`, value);
    });

    /* 卡片内容先缩小淡出，再换成新套餐 */
    stack.classList.add('is-switching');
    clearTimeout(timer);
    timer = setTimeout(() => {
      $('#heroCardName').textContent = product.name;
      $('#heroCardMeta').textContent = `${product.period} · 本人账号`;
      $('#heroCardPrice').textContent = formatMoney(product.priceCents);
      stack.classList.remove('is-switching');
    }, 180);

    label.innerHTML = `<strong>${esc(product.name)}</strong> · ${formatMoney(product.priceCents)} / ${esc(product.period)}`;
    link.href = buyLink(product);
  }

  picker.addEventListener('click', (event) => {
    const pill = event.target.closest('[data-sku]');
    if (!pill) return;
    const product = list.find((item) => item.sku === pill.dataset.sku);
    if (product) select(product);
  });

  if (list.length) select(list[0]);
}
