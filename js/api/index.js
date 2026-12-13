/* 接口入口：页面只依赖这里导出的 api，不关心背后是模拟数据还是真实后端。
   数据结构（Product / CouponResult / Order / PaymentTicket）见 API.md。 */
import { siteConfig } from '../config.js';
import { createHttpApi } from './http.js';
import { createMockApi } from './mock.js';

export { ApiError } from './errors.js';

export function createApi(options = {}) {
  const {
    mode = siteConfig.api.mode,
    baseUrl = siteConfig.api.baseUrl,
    timeout = siteConfig.api.timeout,
  } = options;

  return mode === 'http' ? createHttpApi({ baseUrl, timeout }) : createMockApi();
}

export const api = createApi();
