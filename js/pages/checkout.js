/* 下单页：读取商品 → 选付款方式、填邮箱和优惠码 → 创建订单 → 跳到订单页 */
import { api } from '../api/index.js';
import { siteConfig } from '../config.js';
import { $, esc, icon, show, hide } from '../core/dom.js';
import { formatAmount, formatMoney, isValidEmail } from '../core/format.js';
import { renderSegmented, setHint, setLoading, renderState } from '../core/forms.js';

const EMAIL_HINT = '订单链接和售后通知都发到这个邮箱，请填你自己的。';

export async function initCheckout() {
  const params = new URLSearchParams(window.location.search);
  const sku = params.get('sku');
  const els = {
    state: $('#checkoutState'),
    view: $('#checkout'),
    title: $('#offerTitle'),
    meta: $('#offerMeta'),
    status: $('#offerStatus'),
    buyerNotes: $('#buyerNotes'),
    afterSales: $('#afterSales'),
    unitPrice: $('#unitPrice'),
    payChannel: $('#payChannel'),
    payChannelHint: $('#payChannelHint'),
    couponInput: $('#couponInput'),
    applyCoupon: $('#applyCoupon'),
    couponHint: $('#couponHint'),
    emailInput: $('#emailInput'),
    emailField: $('#emailField'),
    emailHint: $('#emailHint'),
    rowAmount: $('#rowAmount'),
    rowDiscountWrap: $('#rowDiscountWrap'),
    rowDiscount: $('#rowDiscount'),
    rowPayable: $('#rowPayable'),
    agreeTerms: $('#agreeTerms'),
    agreeField: $('#agreeField'),
    formError: $('#formError'),
    submit: $('#submitOrder'),
  };

  if (!sku) {
    renderState(els.state, { title: '没有指定商品', text: '请回到套餐页重新选择。', actions: [{ label: '去看套餐', href: 'index.html#pricing' }] });
    return;
  }

  renderState(els.state, { title: '正在加载商品', loading: true });

  let product;
  try {
    product = await api.getProduct(sku);
  } catch (error) {
    renderState(els.state, {
      title: '商品加载失败',
      text: error.message,
      actions: [
        { label: '重试', onClick: () => window.location.reload() },
        { label: '返回套餐', href: 'index.html#pricing' },
      ],
    });
    return;
  }

  hide(els.state);
  show(els.view);

  const state = {
    product,
    payChannel: siteConfig.payChannels[0]?.id || 'alipay',
    coupon: null,                 // 校验通过的优惠
  };
  let busy = false;

  /* 商品信息 */
  els.title.textContent = product.name;
  els.meta.innerHTML = `${esc(product.period)} · 本人账号开通<span class="meta-dot" aria-hidden="true"></span>官方 ${esc(product.officialPrice)}`;
  els.status.textContent = product.inStock ? '可购买' : '暂时缺货';
  els.status.className = `status-pill ${product.inStock ? 'is-done' : 'is-closed'}`;
  renderNotes(els.buyerNotes, product.buyerNotes, 'warn');
  renderNotes(els.afterSales, product.afterSales, 'ok');
  els.unitPrice.textContent = formatAmount(product.priceCents);

  /* 付款方式 */
  const channels = siteConfig.payChannels;
  renderSegmented(els.payChannel, {
    name: 'payChannel',
    options: channels,
    value: state.payChannel,
    onChange: (id, option) => {
      state.payChannel = id;
      els.payChannelHint.textContent = option?.hint || '';
    },
  });
  els.payChannelHint.textContent = channels[0]?.hint || '';

  /* 优惠码：链接里带了就先填上并自动验证 */
  const preset = (params.get('coupon') || '').trim();
  if (preset) els.couponInput.value = preset;
  if (preset) applyCoupon();
  else renderAmounts();

  els.couponInput.addEventListener('input', () => {
    if (state.coupon && els.couponInput.value.trim().toUpperCase() !== state.coupon.code) {
      state.coupon = null;
      setHint(els.couponHint, '');
      renderAmounts();
    }
  });
  els.couponInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      applyCoupon();
    }
  });
  els.applyCoupon.addEventListener('click', () => applyCoupon());

  els.agreeTerms.addEventListener('change', () => els.agreeField.classList.remove('has-error'));
  els.emailInput.addEventListener('input', () => {
    els.emailField.classList.remove('has-error');
    if (els.emailHint.classList.contains('is-error')) setHint(els.emailHint, EMAIL_HINT);
  });
  els.submit.addEventListener('click', () => submit());

  if (!product.inStock) {
    els.submit.disabled = true;
    els.submit.textContent = '暂时缺货';
  }

  async function applyCoupon() {
    const requested = els.couponInput.value.trim();
    state.coupon = null;
    if (!requested) {
      setHint(els.couponHint, '');
      renderAmounts();
      return;
    }

    setLoading(els.applyCoupon, true, '验证中');
    try {
      const result = await api.validateCoupon({ code: requested, sku: product.sku, payChannel: state.payChannel });
      /* 请求期间用户又改了优惠码，这次结果作废 */
      if (els.couponInput.value.trim().toUpperCase() !== requested.toUpperCase()) return;
      if (result.valid) {
        state.coupon = result;
        setHint(els.couponHint, `${result.label}，已减 ${formatMoney(result.discountCents)}`, 'ok');
      } else {
        setHint(els.couponHint, result.reason || '优惠码不可用', 'error');
      }
    } catch (error) {
      setHint(els.couponHint, error.message, 'error');
    } finally {
      setLoading(els.applyCoupon, false);
      renderAmounts();
    }
  }

  function renderAmounts() {
    const discount = state.coupon ? state.coupon.discountCents : 0;
    els.rowAmount.textContent = formatMoney(product.priceCents);
    els.rowDiscountWrap.hidden = !state.coupon;
    els.rowDiscount.textContent = `−${formatMoney(discount)}`;
    els.rowPayable.textContent = formatMoney(product.priceCents - discount);
  }

  async function submit() {
    if (busy) return;
    els.emailField.classList.remove('has-error');
    els.agreeField.classList.remove('has-error');
    setHint(els.formError, '');
    setHint(els.emailHint, EMAIL_HINT);

    const email = els.emailInput.value.trim();
    if (!isValidEmail(email)) {
      els.emailField.classList.add('has-error');
      setHint(els.emailHint, '请填写能正常收信的邮箱', 'error');
      els.emailInput.focus();
      return;
    }
    if (!els.agreeTerms.checked) {
      els.agreeField.classList.add('has-error');
      setHint(els.formError, '请先阅读并同意买家须知和售后条款', 'error');
      return;
    }

    /* 填了优惠码但还没验证：先验证，没通过就停在这里 */
    const code = els.couponInput.value.trim();
    if (code && !state.coupon) await applyCoupon();
    if (code && !state.coupon) {
      els.couponInput.focus();
      return;
    }

    busy = true;
    setLoading(els.submit, true, '提交中…');
    try {
      const order = await api.createOrder({
        sku: product.sku,
        email,
        payChannel: state.payChannel,
        couponCode: state.coupon?.code || null,
      });
      window.location.href = `order.html?no=${encodeURIComponent(order.orderNo)}&email=${encodeURIComponent(email)}`;
    } catch (error) {
      setHint(els.formError, error.message, 'error');
    } finally {
      busy = false;
      setLoading(els.submit, false);
    }
  }
}

function renderNotes(list, notes, tone) {
  const names = { warn: 'warn', ok: 'check', info: 'info' };
  list.innerHTML = (notes || []).map((note) => `
    <li class="is-${tone}">${icon(names[tone] || 'info')}<span>${esc(note)}</span></li>`).join('');
}
