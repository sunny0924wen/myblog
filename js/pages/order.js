/* 订单页：带参数进入时直接展示订单，不带参数时是订单查询。
   页面只根据 order.nextAction 决定显示哪一块，不关心后台是怎么开通的：
     pay          → 待付款：展示收款码
     submit_info  → 已付款，等买家提交开通信息
     wait         → 开通中：轮询直到完成
     none         → 已开通
     reorder      → 已关闭 */
import { api } from '../api/index.js';
import { siteConfig } from '../config.js';
import { $, esc, icon, show, hide } from '../core/dom.js';
import {
  formatAmount, formatMoney, formatDateTime, formatDate, formatTime, formatCountdown, isValidEmail,
} from '../core/format.js';
import { renderSegmented, setHint, setLoading, renderState } from '../core/forms.js';

const STATUS = {
  pending_payment: { label: '待付款', tone: 'is-pending' },
  paid: { label: '待提交信息', tone: 'is-active' },
  processing: { label: '开通中', tone: 'is-active' },
  completed: { label: '已开通', tone: 'is-done' },
  closed: { label: '已关闭', tone: 'is-closed' },
};

const STEPS = ['提交订单', '完成付款', '开通', '已完成'];

const CLOSE_REASON = {
  expired: '收款码超时未付款，订单已自动关闭。',
  cancelled: '订单已取消。',
  refund: '订单已退款关闭。',
};

export function initOrder() {
  const params = new URLSearchParams(window.location.search);
  const no = params.get('no');
  const email = params.get('email');
  const token = params.get('t');

  bindLookup();
  if (no && (email || token)) {
    open(no, { email: email || undefined, token: token || undefined });
  } else {
    show(els.lookup);
  }
}

const els = {
  state: $('#orderState'),
  lookup: $('#lookupPanel'),
  lookupForm: $('#lookupForm'),
  lookupNo: $('#lookupNo'),
  lookupEmail: $('#lookupEmail'),
  lookupNoHint: $('#lookupNoHint'),
  lookupEmailHint: $('#lookupEmailHint'),
  lookupSubmit: $('#lookupSubmit'),
  view: $('#orderView'),
  orderNo: $('#orderNo'),
  orderTime: $('#orderTime'),
  orderStatus: $('#orderStatus'),
  summaryProduct: $('#summaryProduct'),
  summaryAmounts: $('#summaryAmounts'),
  summaryInfo: $('#summaryInfo'),
  action: $('#orderAction'),
  stepper: $('#stepper'),
};

const state = {
  orderNo: '',
  creds: {},
  order: null,
  channel: null,
  ticketRequest: '',       // 最近一次收款码请求，用来丢弃过期响应
  pollTimer: 0,
  tickTimer: 0,
};

/* ---------- 进入订单 ---------- */

async function open(orderNo, creds) {
  clearTimeout(state.pollTimer);
  clearInterval(state.tickTimer);
  state.orderNo = orderNo;
  state.creds = creds;
  state.order = null;

  if (els.lookup.hidden) renderState(els.state, { title: '正在查询订单', loading: true });
  setLoading(els.lookupSubmit, true, '查询中…');

  try {
    const order = await api.getOrder(orderNo, creds);
    state.order = order;
    state.channel = order.payChannel && siteConfig.payChannels.some((item) => item.id === order.payChannel)
      ? order.payChannel
      : (siteConfig.payChannels[0]?.id || 'alipay');
    hide(els.state);
    hide(els.lookup);
    show(els.view);
    render(order);
    schedule();
  } catch (error) {
    if (els.lookup.hidden) {
      renderState(els.state, {
        title: '订单加载失败',
        text: error.message,
        actions: [{
          label: '重新查询',
          onClick: () => {
            hide(els.state);
            show(els.lookup);
            els.lookupNo.value = orderNo;
          },
        }],
      });
    } else {
      setHint(els.lookupNoHint, error.message, 'error');
    }
  } finally {
    setLoading(els.lookupSubmit, false);
  }
}

function bindLookup() {
  els.lookupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const no = els.lookupNo.value.trim();
    const email = els.lookupEmail.value.trim();
    let valid = true;
    setHint(els.lookupNoHint, '');
    setHint(els.lookupEmailHint, '');
    if (!no) {
      setHint(els.lookupNoHint, '请输入订单号', 'error');
      valid = false;
    }
    if (!isValidEmail(email)) {
      setHint(els.lookupEmailHint, '请输入下单时填写的邮箱', 'error');
      valid = false;
    }
    if (valid) open(no, { email });
  });

  els.action.addEventListener('click', (event) => {
    const act = event.target.closest('[data-act]')?.dataset.act;
    if (act === 'mock-pay') mockPay();
    if (act === 'submit-info') submitInfo();
  });
}

/* ---------- 轮询 ---------- */

const signature = (order) => [order.status, order.nextAction, order.payChannel, order.payableCents].join('|');

function schedule() {
  clearTimeout(state.pollTimer);
  const order = state.order;
  if (!order || (order.nextAction !== 'pay' && order.nextAction !== 'wait')) return;

  state.pollTimer = setTimeout(async () => {
    try {
      const next = await api.getOrder(state.orderNo, state.creds);
      if (state.order !== order) return;               /* 期间打开了别的订单 */
      const changed = signature(next) !== signature(order);
      /* 待付款时只是换了付款方式：面板里已经是新方式，不必重画 */
      const onlyChannel = changed && next.status === order.status && next.payableCents === order.payableCents;
      state.order = next;
      if (changed && !onlyChannel) render(next);
    } catch {
      /* 单次查询失败不打扰用户，下一轮再试 */
    }
    schedule();
  }, siteConfig.order.pollIntervalMs);
}

/* ---------- 渲染 ---------- */

function render(order) {
  const status = STATUS[order.status] || { label: order.status, tone: '' };
  els.orderNo.textContent = order.orderNo;
  els.orderTime.textContent = `下单时间 ${formatDateTime(order.createdAt)}`;
  els.orderStatus.textContent = status.label;
  els.orderStatus.className = `status-pill ${status.tone}`;

  renderSummary(order);
  renderStepper(order);
  renderAction(order);
}

function renderSummary(order) {
  const accent = order.product.accent || {};
  els.summaryProduct.innerHTML = `
    <span class="product-glyph" style="--hi:${esc(accent.hi || '#c3cdb4')};--mid:${esc(accent.mid || '#80906f')};--lo:${esc(accent.lo || '#2b362a')}">${icon('spark')}</span>
    <div>
      <h2>${esc(order.product.name)}</h2>
      <p>${esc(order.product.period)} · 本人账号开通</p>
    </div>`;

  els.summaryAmounts.innerHTML = `
    <div><dt>商品金额</dt><dd>${formatMoney(order.amountCents)}</dd></div>
    ${order.discountCents ? `<div><dt>优惠${order.couponCode ? `（${esc(order.couponCode)}）` : ''}</dt><dd class="is-discount">−${formatMoney(order.discountCents)}</dd></div>` : ''}
    <div class="is-total"><dt>实付</dt><dd>${formatMoney(order.payableCents)}</dd></div>`;

  const channel = siteConfig.payChannels.find((item) => item.id === order.payChannel);
  const rows = [
    ['付款方式', channel ? esc(channel.label) : '—', 'channel'],
    ['联系邮箱', esc(order.email)],
    order.paidAt ? ['付款时间', formatDateTime(order.paidAt)] : null,
    order.completedAt ? ['开通时间', formatDateTime(order.completedAt)] : null,
    order.warrantyUntil ? ['质保至', formatDate(order.warrantyUntil)] : null,
  ];
  els.summaryInfo.innerHTML = rows.filter(Boolean).map(([key, value, row]) => (
    `<div${row ? ` data-row="${row}"` : ''}><dt>${key}</dt><dd>${value}</dd></div>`
  )).join('');
}

/* 待付款时可以换付款方式，摘要里的「付款方式」跟着改 */
function setSummaryChannel(channelId) {
  const channel = siteConfig.payChannels.find((item) => item.id === channelId);
  const row = $('[data-row="channel"]', els.summaryInfo);
  if (row) $('dd', row).textContent = channel ? channel.label : '—';
}

function renderStepper(order) {
  const stage = { pay: 1, submit_info: 2, wait: 2, none: 4, reorder: 0 }[order.nextAction] ?? 0;
  const closed = order.nextAction === 'reorder';
  const done = order.nextAction === 'none';
  els.stepper.innerHTML = STEPS.map((label, index) => {
    const isDone = (done || index < stage);
    const isActive = !closed && !done && index === stage;
    return `<li class="${isDone ? 'is-done' : ''} ${isActive ? 'is-active' : ''}">${label}</li>`;
  }).join('');
}

function renderAction(order) {
  clearInterval(state.tickTimer);
  state.ticketRequest = '';
  const renderers = { pay: renderPay, submit_info: renderInfo, wait: renderWait, none: renderDone, reorder: renderClosed };
  (renderers[order.nextAction] || renderClosed)(order);
}

/* 待付款：收款码 + 倒计时 */
function renderPay(order) {
  const channels = siteConfig.payChannels;
  const hint = channels.find((item) => item.id === state.channel)?.hint || '';
  const devBox = api.mode === 'mock' ? `
    <div class="dev-box">
      <span class="dev-text">开发调试：当前是模拟接口，点击下面的按钮相当于支付平台回调「付款成功」。</span>
      <button class="button button-sm button-outline" type="button" data-act="mock-pay">模拟付款成功</button>
    </div>` : '';

  els.action.innerHTML = `
    <p class="action-title">扫码付款</p>
    <p class="action-sub">付款完成后，页面会自动更新。</p>
    <div class="action-field" data-channel></div>
    <p class="pay-amount"><span class="currency">¥</span><strong data-amount>${formatAmount(order.payableCents)}</strong></p>
    <div class="qr-box"><canvas data-qr role="img" aria-label="收款二维码"></canvas></div>
    <p class="pay-countdown">收款码 <b data-countdown>--:--</b> 后失效</p>
    <p class="field-hint pay-hint" data-pay-hint>${esc(hint)}</p>
    ${devBox}`;

  renderSegmented($('[data-channel]', els.action), {
    name: 'orderChannel',
    options: channels,
    value: state.channel,
    onChange: (id, option) => {
      state.channel = id;
      setHint($('[data-pay-hint]', els.action), option?.hint || '');
      setSummaryChannel(id);
      loadTicket(id);
    },
  });
  loadTicket(state.channel);
}

async function loadTicket(channel) {
  const order = state.order;
  const request = `${order.orderNo}:${channel}`;
  state.ticketRequest = request;
  $('[data-qr]', els.action)?.classList.add('is-loading');

  try {
    const ticket = await api.createPayment(order.orderNo, { ...state.creds, channel });
    /* 请求期间已经切换了付款方式，或订单状态变了，这次结果作废 */
    if (state.ticketRequest !== request || state.order !== order) return;

    const amount = $('[data-amount]', els.action);
    if (amount) amount.textContent = formatAmount(ticket.amountCents);

    const canvas = $('[data-qr]', els.action);
    if (canvas) {
      if (ticket.qrImageUrl) {
        const image = document.createElement('img');
        image.src = ticket.qrImageUrl;
        image.alt = '收款二维码';
        image.width = 352;
        image.height = 352;
        canvas.replaceWith(image);
      } else {
        drawMockQr(canvas, ticket.qrContent || ticket.orderNo);
        canvas.classList.remove('is-loading');
      }
    }
    startCountdown(ticket.expiresAt);
  } catch (error) {
    if (state.ticketRequest !== request) return;
    $('.qr-box', els.action)?.classList.add('has-error');
    setHint($('.pay-hint', els.action), error.message, 'error');
  }
}

function startCountdown(expiresAt) {
  clearInterval(state.tickTimer);
  const el = $('[data-countdown]', els.action);
  if (!el) return;
  function update() {
    const left = expiresAt - Date.now();
    el.textContent = formatCountdown(left);
    if (left <= 0) {
      clearInterval(state.tickTimer);
      refresh();
    }
  }
  update();
  state.tickTimer = setInterval(update, 1000);
}

async function refresh() {
  try {
    const next = await api.getOrder(state.orderNo, state.creds);
    if (signature(next) !== signature(state.order)) {
      state.order = next;
      render(next);
      schedule();
    }
  } catch {
    /* 查询失败时等下一轮轮询 */
  }
}

/* 已付款：等买家提交开通信息 */
function renderInfo(order) {
  els.action.innerHTML = `
    <p class="action-title">提交开通信息</p>
    <p class="action-sub">订单已付款，还差这一步。</p>
    <div class="notice">${icon('info')}<p>${esc(order.fulfillmentHint || '按订单页提示提交开通所需的信息。')}</p></div>
    <div class="field">
      <label class="field-label" for="fulfillmentInfo">开通信息</label>
      <textarea id="fulfillmentInfo" rows="5" autocomplete="off" spellcheck="false" placeholder="在此粘贴订单页提示的开通信息"></textarea>
      <p class="field-hint">开通信息只用于本次开通，提交后不会保存，也不会再显示。</p>
    </div>
    <p class="form-error" role="alert"></p>
    <button class="button button-block" type="button" data-act="submit-info">提交并开始开通</button>`;
}

async function submitInfo() {
  const button = $('[data-act="submit-info"]', els.action);
  const textarea = $('#fulfillmentInfo');
  const errorBox = $('.form-error', els.action);
  const info = textarea.value.trim();
  if (!info) {
    setHint(errorBox, '请先填写开通信息', 'error');
    textarea.focus();
    return;
  }

  setLoading(button, true, '提交中…');
  try {
    const order = await api.submitFulfillmentInfo(state.orderNo, { ...state.creds, payload: { info } });
    state.order = order;
    render(order);
    schedule();
  } catch (error) {
    setHint(errorBox, error.message, 'error');
    setLoading(button, false);
  }
}

/* 开通中 */
function renderWait(order) {
  const eta = order.estimatedDoneAt ? `预计 ${formatTime(order.estimatedDoneAt)} 前完成，` : '';
  els.action.innerHTML = `
    <span class="spinner" aria-hidden="true"></span>
    <p class="action-title">正在开通</p>
    <p class="action-sub">${eta}通常需要 1–2 分钟。页面会自动更新，可以先去忙别的。</p>`;
}

/* 已开通 */
function renderDone(order) {
  els.action.innerHTML = `
    <span class="result-icon">${icon('check')}</span>
    <p class="action-title">已开通</p>
    <p class="action-sub">${esc(order.product.name)} 已经开到你的账号。回到账号刷新即可看到，状态没更新就退出后重新登录。质保至 ${formatDate(order.warrantyUntil)}。</p>
    <ul class="result-tips">
      <li>${icon('check')}<span>核对订阅状态和有效期</span></li>
      <li>${icon('check')}<span>有异常从本页联系客服，不要重复下单</span></li>
    </ul>
    <a class="button button-block" href="index.html#pricing">回套餐页</a>`;
}

/* 已关闭 */
function renderClosed(order) {
  els.action.innerHTML = `
    <span class="result-icon is-muted">${icon('close')}</span>
    <p class="action-title">订单已关闭</p>
    <p class="action-sub">${esc(CLOSE_REASON[order.closedReason] || '订单已关闭。')}</p>
    <a class="button button-block" href="checkout.html?sku=${encodeURIComponent(order.product.sku)}">重新下单</a>`;
}

/* ---------- 模拟模式专用 ---------- */

async function mockPay() {
  const button = $('[data-act="mock-pay"]', els.action);
  setLoading(button, true, '处理中…');
  try {
    const order = await api.simulatePaymentSuccess(state.orderNo, state.creds);
    state.order = order;
    render(order);
    schedule();
  } catch (error) {
    setHint($('.dev-text', els.action), error.message, 'error');
    setLoading(button, false);
  }
}

/* 真实环境的收款码由 qrImageUrl 提供。这里画一个看起来像二维码的图案，只用于演示。 */
function drawMockQr(canvas, seed) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const size = 176 * dpr;
  const count = 25;
  const pad = 2;
  const cell = size / (count + pad * 2);
  canvas.width = size;
  canvas.height = size;

  const context = canvas.getContext('2d');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, size, size);
  context.fillStyle = '#000';

  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const random = () => {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    return (hash >>> 0) / 4294967296;
  };

  for (let y = 0; y < count; y += 1) {
    for (let x = 0; x < count; x += 1) {
      const inFinder = (x < 8 && y < 8) || (x >= count - 8 && y < 8) || (x < 8 && y >= count - 8);
      if (!inFinder && random() < 0.46) {
        context.fillRect((x + pad) * cell, (y + pad) * cell, cell * 0.92, cell * 0.92);
      }
    }
  }

  function finder(x, y) {
    context.fillRect(x * cell, y * cell, 7 * cell, 7 * cell);
    context.fillStyle = '#fff';
    context.fillRect((x + 1) * cell, (y + 1) * cell, 5 * cell, 5 * cell);
    context.fillStyle = '#000';
    context.fillRect((x + 2) * cell, (y + 2) * cell, 3 * cell, 3 * cell);
  }
  finder(pad, pad);
  finder(pad + count - 7, pad);
  finder(pad, pad + count - 7);
}
