/* 模拟适配器：不依赖后端，用 localStorage 保存订单，行为与真实接口保持一致。
   订单状态按时间推导（付款 → 提交信息 → 开通中 → 已开通），不需要定时器。 */
import { ApiError } from './errors.js';
import { products, coupons } from './mock-data.js';
import { siteConfig } from '../config.js';

const STORE_KEY = 'kanso.mock.orders.v1';
const PROCESS_MS = 8000;                                  // 付款后模拟的开通耗时
const WARRANTY_MS = 30 * 24 * 60 * 60 * 1000;
const LATENCY = [160, 420];                               // 模拟网络延迟（毫秒）

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const later = () => sleep(LATENCY[0] + Math.random() * (LATENCY[1] - LATENCY[0]));

function readOrders() {
  try {
    const data = JSON.parse(localStorage.getItem(STORE_KEY));
    return data && typeof data === 'object' ? data : {};
  } catch {
    return {};
  }
}

function writeOrders(orders) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(orders));
  } catch {
    /* 存储不可用时，订单只保留在内存里 */
  }
}

function createOrderNo(date) {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const day = [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part, index) => (index ? String(part).padStart(2, '0') : String(part)))
    .join('');
  let tail = '';
  for (let i = 0; i < 8; i += 1) tail += abc[Math.floor(Math.random() * abc.length)];
  return `KS${day}${tail}`;
}

function maskEmail(email) {
  const [name, domain] = String(email).split('@');
  if (!domain) return String(email);
  const head = name.slice(0, Math.min(2, name.length));
  return `${head}${'*'.repeat(Math.max(3, name.length - head.length))}@${domain}`;
}

function findProduct(sku) {
  const product = products.find((item) => item.sku === sku);
  if (!product) throw new ApiError('商品不存在或已下架', { status: 404, code: 'PRODUCT_NOT_FOUND' });
  return product;
}

/* 算价：商品价 − 优惠 */
function quote(product, couponCode) {
  let coupon = null;
  if (couponCode) {
    const found = coupons[String(couponCode).toUpperCase()];
    if (!found) throw new ApiError('优惠码无效', { status: 422, code: 'COUPON_INVALID' });
    coupon = found;
  }
  const amountCents = product.priceCents;
  const discountCents = coupon ? Math.min(coupon.amountCents, amountCents) : 0;
  return { amountCents, discountCents, payableCents: amountCents - discountCents, coupon };
}

/* 订单当前处于哪个阶段 */
function resolveState(record, product) {
  const now = Date.now();
  if (record.closedAt || (!record.paidAt && now >= record.expiresAt)) {
    return { status: 'closed', nextAction: 'reorder' };
  }
  if (!record.paidAt) return { status: 'pending_payment', nextAction: 'pay' };
  if (product.needsInfo && !record.infoSubmittedAt) return { status: 'paid', nextAction: 'submit_info' };
  const start = record.infoSubmittedAt || record.paidAt;
  return now < start + PROCESS_MS
    ? { status: 'processing', nextAction: 'wait' }
    : { status: 'completed', nextAction: 'none' };
}

/* 内部记录 → 接口返回的订单结构 */
function toOrder(record) {
  const product = findProduct(record.sku);
  const { status, nextAction } = resolveState(record, product);
  const start = record.infoSubmittedAt || record.paidAt;
  const done = start ? start + PROCESS_MS : 0;
  const completed = nextAction === 'none';
  return {
    orderNo: record.orderNo,
    status,
    nextAction,
    closedReason: status === 'closed' ? (record.closedReason || 'expired') : null,
    product: {
      sku: product.sku,
      name: product.name,
      period: product.period,
      category: product.category,
      accent: product.accent,
    },
    amountCents: record.amountCents,
    discountCents: record.discountCents,
    payableCents: record.payableCents,
    couponCode: record.couponCode || null,
    payChannel: record.payChannel || null,
    email: maskEmail(record.email),
    createdAt: record.createdAt,
    expiresAt: !record.paidAt ? record.expiresAt : null,
    paidAt: record.paidAt || null,
    processingAt: record.paidAt && (record.infoSubmittedAt || !product.needsInfo) ? start : null,
    estimatedDoneAt: nextAction === 'wait' ? done : null,
    completedAt: completed ? done : null,
    warrantyUntil: completed ? done + WARRANTY_MS : null,
    fulfillmentHint: nextAction === 'submit_info' ? product.fulfillmentHint : null,
  };
}

export function createMockApi() {
  const orders = readOrders();

  /* 订单归属校验：订单号 + 邮箱（演示用；真实环境由后端签发带签名的订单链接） */
  function findRecord(orderNo, creds = {}) {
    const record = orders[orderNo];
    if (!record) throw notFound();
    if (creds.token) {
      throw new ApiError('订单链接无效或已过期', { status: 401, code: 'ORDER_TOKEN_INVALID' });
    }
    if (String(creds.email || '').trim().toLowerCase() !== record.email) throw notFound();
    return record;
  }

  function notFound() {
    return new ApiError('没有找到这个订单，请核对订单号和邮箱', { status: 404, code: 'ORDER_NOT_FOUND' });
  }

  return {
    mode: 'mock',

    async getProducts() {
      await later();
      return [...products].sort((a, b) => a.sort - b.sort).map((product) => structuredClone(product));
    },

    async getProduct(sku) {
      await later();
      return structuredClone(findProduct(sku));
    },

    /* 校验优惠码：无效时不抛错，返回 valid: false 和原因 */
    async validateCoupon({ code, sku } = {}) {
      await later();
      const product = findProduct(sku);
      if (!code) {
        return { valid: false, reason: '请输入优惠码', code: '', label: '', discountCents: 0, payableCents: product.priceCents };
      }
      const normalized = String(code).trim().toUpperCase();
      const coupon = coupons[normalized];
      if (!coupon) {
        return { valid: false, reason: '优惠码无效或已过期', code: normalized, label: '', discountCents: 0, payableCents: product.priceCents };
      }
      const { discountCents, payableCents } = quote(product, normalized);
      return { valid: true, reason: '', code: normalized, label: coupon.label, discountCents, payableCents };
    },

    async createOrder({ sku, email, payChannel, couponCode } = {}) {
      await later();
      const product = findProduct(sku);
      if (!product.inStock) throw new ApiError('商品暂时缺货', { status: 409, code: 'PRODUCT_UNAVAILABLE' });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim())) {
        throw new ApiError('邮箱格式不正确', { status: 400, code: 'INVALID_EMAIL' });
      }
      const { amountCents, discountCents, payableCents, coupon } = quote(product, couponCode);

      const now = Date.now();
      const record = {
        orderNo: createOrderNo(new Date(now)),
        sku: product.sku,
        email: String(email).trim().toLowerCase(),
        payChannel: payChannel || siteConfig.payChannels[0]?.id || 'alipay',
        couponCode: coupon ? coupon.code : null,
        amountCents,
        discountCents,
        payableCents,
        createdAt: now,
        expiresAt: now + siteConfig.order.payTtlMinutes * 60 * 1000,
        paidAt: 0,
        infoSubmittedAt: 0,
        closedAt: 0,
        closedReason: null,
      };
      orders[record.orderNo] = record;
      writeOrders(orders);
      return toOrder(record);
    },

    async getOrder(orderNo, creds = {}) {
      await later();
      return toOrder(findRecord(orderNo, creds));
    },

    /* 发起付款：返回收款码信息 */
    async createPayment(orderNo, creds = {}) {
      await later();
      const record = findRecord(orderNo, creds);
      const product = findProduct(record.sku);
      if (resolveState(record, product).nextAction !== 'pay') {
        throw new ApiError('订单当前状态不能付款', { status: 409, code: 'ORDER_NOT_PAYABLE' });
      }
      if (creds.channel) record.payChannel = creds.channel;
      writeOrders(orders);
      return {
        orderNo,
        channel: record.payChannel,
        currency: 'CNY',
        amountCents: record.payableCents,
        qrImageUrl: null,
        qrContent: `mock://pay/${orderNo}?channel=${encodeURIComponent(record.payChannel)}`,
        expiresAt: record.expiresAt,
      };
    },

    /* 买家提交开通信息 */
    async submitFulfillmentInfo(orderNo, creds = {}) {
      await later();
      const record = findRecord(orderNo, creds);
      const product = findProduct(record.sku);
      if (resolveState(record, product).nextAction !== 'submit_info') {
        throw new ApiError('订单当前不需要提交开通信息', { status: 409, code: 'ORDER_NOT_AWAITING_INFO' });
      }
      if (!String(creds.payload?.info || '').trim()) {
        throw new ApiError('请填写开通信息', { status: 400, code: 'EMPTY_INFO' });
      }
      record.infoSubmittedAt = Date.now();     // 开通信息本身不落盘
      writeOrders(orders);
      return toOrder(record);
    },

    /* 以下两个方法只在模拟模式存在 */

    /* 模拟支付平台回调「付款成功」 */
    async simulatePaymentSuccess(orderNo, creds = {}) {
      await sleep(400);
      const record = findRecord(orderNo, creds);
      const product = findProduct(record.sku);
      if (resolveState(record, product).nextAction !== 'pay') {
        throw new ApiError('订单当前状态不能付款', { status: 409, code: 'ORDER_NOT_PAYABLE' });
      }
      record.paidAt = Date.now();
      writeOrders(orders);
      return toOrder(record);
    },

    /* 清空本地模拟订单 */
    reset() {
      Object.keys(orders).forEach((key) => delete orders[key]);
      writeOrders(orders);
    },
  };
}
