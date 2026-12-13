/* 真实后端适配器：所有请求走 fetch，接口约定见 API.md。
   返回结构与模拟适配器完全一致，页面代码不需要改动。 */
import { ApiError } from './errors.js';

export function createHttpApi({ baseUrl = '/api', timeout = 10000 } = {}) {
  async function request(method, path, { query, body } = {}) {
    const url = new URL(baseUrl + path, window.location.origin);
    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        if (value != null && value !== '') url.searchParams.set(key, value);
      });
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    let response;
    try {
      response = await fetch(url, {
        method,
        signal: controller.signal,
        credentials: 'same-origin',
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch (error) {
      throw new ApiError(
        error.name === 'AbortError' ? '请求超时，请稍后重试' : '网络连接失败，请检查网络后重试',
        { code: 'NETWORK_ERROR' },
      );
    } finally {
      clearTimeout(timer);
    }

    let payload = null;
    try {
      payload = await response.json();
    } catch {
      /* 响应不是 JSON 时按错误处理 */
    }

    if (!response.ok || !payload || payload.code !== 0) {
      throw new ApiError(payload?.message || `请求失败（HTTP ${response.status}）`, {
        status: response.status,
        code: payload?.code || 'HTTP_ERROR',
        details: payload?.details ?? null,
      });
    }
    return payload.data;
  }

  const get = (path, query) => request('GET', path, { query });
  const post = (path, body) => request('POST', path, { body });
  const orderPath = (orderNo) => `/orders/${encodeURIComponent(orderNo)}`;

  return {
    mode: 'http',

    getProducts: () => get('/products'),
    getProduct: (sku) => get(`/products/${encodeURIComponent(sku)}`),
    validateCoupon: (input) => post('/coupons/validate', input),
    createOrder: (input) => post('/orders', input),
    getOrder: (orderNo, creds = {}) => get(orderPath(orderNo), creds),
    createPayment: (orderNo, input = {}) => post(`${orderPath(orderNo)}/payments`, input),
    submitFulfillmentInfo: (orderNo, input = {}) => post(`${orderPath(orderNo)}/fulfillment`, input),
  };
}
